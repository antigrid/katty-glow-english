import { createSign } from "node:crypto";
import type { NormalizedLead } from "@/types/leads";

type GoogleSheetsAppendResult =
  | {
      ok: true;
      mode: "live";
      spreadsheetUrl: string;
      updatedRange?: string;
      tableRange?: string;
    }
  | { ok: true; mode: "stub"; reason: string };

type GoogleAccessToken = {
  accessToken: string;
  expiresAt: number;
};

const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const DEFAULT_LEADS_RANGE = "Leads!A:R";

let cachedToken: GoogleAccessToken | null = null;

function getRequiredEnv() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim();
  const range = process.env.GOOGLE_SHEETS_LEADS_RANGE?.trim() || DEFAULT_LEADS_RANGE;

  const missing = [
    ["GOOGLE_SHEETS_SPREADSHEET_ID", spreadsheetId],
    ["GOOGLE_SERVICE_ACCOUNT_EMAIL", clientEmail],
    ["GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY", privateKey]
  ]
    .filter(([, value]) => !value)
    .map(([name]) => name);

  return {
    spreadsheetId,
    clientEmail,
    privateKey: privateKey ? normalizePrivateKey(privateKey) : undefined,
    range,
    missing
  };
}

function normalizePrivateKey(privateKey: string) {
  return privateKey.replace(/^"|"$/g, "").replace(/\\n/g, "\n");
}

function base64Url(input: string | Buffer) {
  return Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function signJwt(payload: Record<string, string | number>, privateKey: string) {
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = base64Url(JSON.stringify(payload));
  const unsignedToken = `${header}.${body}`;
  const signature = createSign("RSA-SHA256").update(unsignedToken).end().sign(privateKey);

  return `${unsignedToken}.${base64Url(signature)}`;
}

async function getAccessToken(clientEmail: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);

  if (cachedToken && cachedToken.expiresAt - 60 > now) {
    return cachedToken.accessToken;
  }

  const assertion = signJwt(
    {
      iss: clientEmail,
      scope: GOOGLE_SHEETS_SCOPE,
      aud: GOOGLE_TOKEN_URL,
      exp: now + 3600,
      iat: now
    },
    privateKey
  );

  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });

  const data = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };

  if (!response.ok || !data.access_token) {
    throw new Error(
      `[google-sheets] OAuth token request failed (${response.status}): ${data.error || "unknown_error"}`
    );
  }

  cachedToken = {
    accessToken: data.access_token,
    expiresAt: now + (data.expires_in || 3600)
  };

  return data.access_token;
}

function toSheetCell(value: string | undefined) {
  const cell = value?.trim() || "";

  if (/^[=+\-@]/.test(cell)) {
    return `'${cell}`;
  }

  return cell;
}

function leadToSheetRow(lead: NormalizedLead) {
  return [
    lead.created_at,
    lead.name,
    lead.contact,
    lead.tariff,
    lead.form_type,
    lead.current_level,
    lead.weekly_availability,
    lead.comment,
    lead.why_elite,
    lead.utm_source,
    lead.utm_medium,
    lead.utm_campaign,
    lead.utm_content,
    lead.utm_term,
    lead.landing_language,
    lead.page_url,
    lead.status,
    lead.manager_comment
  ].map(toSheetCell);
}

function getSpreadsheetUrl(spreadsheetId: string) {
  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;
}

function getAppendUrl(spreadsheetId: string, range: string) {
  const params = new URLSearchParams({
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    includeValuesInResponse: "false"
  });

  return `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}/values/${encodeURIComponent(range)}:append?${params.toString()}`;
}

export async function appendLeadToGoogleSheet(lead: NormalizedLead): Promise<GoogleSheetsAppendResult> {
  const { spreadsheetId, clientEmail, privateKey, range, missing } = getRequiredEnv();

  if (missing.length > 0) {
    const message = `[google-sheets] Missing required env vars: ${missing.join(", ")}`;

    if (process.env.NODE_ENV === "production") {
      throw new Error(message);
    }

    console.info("[google-sheets:stub] Lead not written because Google Sheets env vars are incomplete.", {
      missing,
      tariff: lead.tariff,
      form_type: lead.form_type,
      utm_source: lead.utm_source
    });

    return { ok: true, mode: "stub", reason: message };
  }

  try {
    const accessToken = await getAccessToken(clientEmail!, privateKey!);
    const response = await fetch(getAppendUrl(spreadsheetId!, range), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: [leadToSheetRow(lead)]
      })
    });

    const data = (await response.json().catch(() => ({}))) as {
      error?: { message?: string; status?: string };
      updates?: { updatedRange?: string; tableRange?: string };
    };

    if (!response.ok) {
      throw new Error(
        `[google-sheets] Append failed (${response.status}): ${
          data.error?.status || data.error?.message || "unknown_error"
        }`
      );
    }

    return {
      ok: true,
      mode: "live",
      spreadsheetUrl: getSpreadsheetUrl(spreadsheetId!),
      updatedRange: data.updates?.updatedRange,
      tableRange: data.updates?.tableRange
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }

    throw new Error("[google-sheets] Append failed with an unknown error.");
  }
}

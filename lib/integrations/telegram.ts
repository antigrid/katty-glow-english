import type { NormalizedLead } from "@/types/leads";

type TelegramNotificationResult =
  | { ok: true; mode: "live"; messageId?: number }
  | { ok: true; mode: "stub"; reason: string }
  | { ok: false; mode: "live" | "missing-env"; error: string; status?: number };

const TELEGRAM_API_BASE = "https://api.telegram.org";
const MAX_TELEGRAM_TEXT_LENGTH = 4096;

function escapeHtml(value: string | undefined) {
  return (value?.trim() || "-")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function truncate(value: string | undefined, maxLength = 700) {
  const text = value?.trim();

  if (!text) {
    return "-";
  }

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1)}...`;
}

function getSpreadsheetUrl() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();

  if (!spreadsheetId) {
    return undefined;
  }

  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;
}

function formatLine(label: string, value: string | undefined) {
  return `<b>${label}:</b> ${escapeHtml(value)}`;
}

function formatLeadMessage(lead: NormalizedLead) {
  const sheetUrl = getSpreadsheetUrl();

  const lines = [
    "<b>New Katty's Language Journey lead</b>",
    formatLine("Name", lead.name),
    formatLine("Contact", lead.contact),
    formatLine("Tariff", lead.tariff),
    formatLine("Form", lead.form_type),
    formatLine("Current level", lead.current_level),
    formatLine("Weekly availability", lead.weekly_availability),
    formatLine("Elite motivation", truncate(lead.why_elite)),
    formatLine("Comment", truncate(lead.comment)),
    formatLine("UTM source", lead.utm_source),
    formatLine("UTM medium", lead.utm_medium),
    formatLine("UTM campaign", lead.utm_campaign),
    formatLine("UTM content", lead.utm_content),
    formatLine("UTM term", lead.utm_term),
    formatLine("Landing language", lead.landing_language),
    formatLine("Page URL", lead.page_url),
    formatLine("Created", lead.created_at)
  ];

  if (sheetUrl) {
    lines.push(`<b>Sheet:</b> <a href="${escapeHtml(sheetUrl)}">Open leads sheet</a>`);
  }

  return lines.join("\n").slice(0, MAX_TELEGRAM_TEXT_LENGTH);
}

function shouldUseStub(token: string | undefined, chatId: string | undefined) {
  if (!token || !chatId) {
    return {
      useStub: true,
      reason: "TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured."
    };
  }

  if (process.env.NODE_ENV !== "production" && process.env.TELEGRAM_ENABLE_LIVE_SEND !== "true") {
    return {
      useStub: true,
      reason: "Live Telegram sending is disabled outside production. Set TELEGRAM_ENABLE_LIVE_SEND=true to test it."
    };
  }

  return { useStub: false, reason: "" };
}

function toSafePreview(lead: NormalizedLead) {
  return {
    tariff: lead.tariff,
    form_type: lead.form_type,
    has_contact: Boolean(lead.contact),
    utm_source: lead.utm_source || undefined,
    utm_campaign: lead.utm_campaign || undefined,
    created_at: lead.created_at
  };
}

export async function sendLeadTelegramNotification(lead: NormalizedLead): Promise<TelegramNotificationResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const text = formatLeadMessage(lead);
  const stub = shouldUseStub(token, chatId);

  if (stub.useStub) {
    if (process.env.NODE_ENV === "production") {
      console.warn("[telegram] Notification not sent.", {
        reason: stub.reason,
        lead: toSafePreview(lead)
      });

      return { ok: false, mode: "missing-env", error: stub.reason };
    }

    console.info("[telegram:stub] Notification not sent.", {
      reason: stub.reason,
      lead: toSafePreview(lead)
    });

    return { ok: true, mode: "stub", reason: stub.reason };
  }

  const response = await fetch(`${TELEGRAM_API_BASE}/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    description?: string;
    result?: { message_id?: number };
  };

  if (!response.ok || data.ok === false) {
    const error = data.description || "Telegram API request failed.";

    console.warn("[telegram] Notification request failed.", {
      status: response.status,
      error,
      lead: toSafePreview(lead)
    });

    return { ok: false, mode: "live", error, status: response.status };
  }

  return { ok: true, mode: "live", messageId: data.result?.message_id };
}

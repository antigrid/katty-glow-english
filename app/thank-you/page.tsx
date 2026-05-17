import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYouContent } from "@/components/sections/ThankYouContent";
import { uaContent } from "@/content";

export const metadata: Metadata = {
  title: `${uaContent.thankYou.generic.headline} — Katty’s Language Journey`,
  description: uaContent.thankYou.generic.body,
  alternates: {
    canonical: "/thank-you"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function ThankYouPage() {
  return (
    <Suspense fallback={null}>
      <ThankYouContent content={uaContent.thankYou} locale={uaContent.locale} />
    </Suspense>
  );
}

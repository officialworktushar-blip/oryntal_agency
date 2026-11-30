import type { Metadata } from "next";
import { Suspense } from "react";
import DigitalWorkforceClient from "@/components/digital-workforce/DigitalWorkforceClient";

export const metadata: Metadata = {
  title: "24/7 Digital Workforce — Automated Front-Desk & Follow-Up Team",
  description:
    "A 24/7 digital front-desk and follow-up team that answers calls in 2 rings, qualifies leads on WhatsApp & social channels, and fills your calendar — from ₹7,999/mo.",
};

export default function DigitalWorkforcePage() {
  return (
    <Suspense>
      <DigitalWorkforceClient />
    </Suspense>
  );
}

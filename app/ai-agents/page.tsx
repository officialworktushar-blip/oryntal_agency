import type { Metadata } from "next";
import { Suspense } from "react";
import AiAgentsClient from "@/components/ai-agents/AiAgentsClient";

export const metadata: Metadata = {
  title: "AI Workforce — 24/7 AI Receptionists & Follow-Up Teams",
  description:
    "Industry-trained AI receptionists that answer calls, WhatsApp, Instagram and Facebook 24/7 — qualifying leads, booking appointments and stopping revenue leakage from ₹7,999/mo.",
};

export default function AiAgentsPage() {
  return (
    <Suspense>
      <AiAgentsClient />
    </Suspense>
  );
}

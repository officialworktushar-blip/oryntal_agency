"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import {
  INDUSTRIES,
  formatINR,
  type DeskPlan,
  type Mode,
} from "@/components/digital-workforce/data";
import { cn } from "@/lib/cn";

export type DemoSelection = {
  industryId: string;
  planName: string;
  mode: Mode;
};

type DemoModalProps = {
  open: boolean;
  onClose: () => void;
  selection: DemoSelection | null;
};

const inputClass =
  "w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand/50 focus:ring-2 focus:ring-brand/20";

function planOptions(
  industryId: string,
  mode: Mode,
): { name: string; monthly: number }[] {
  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0];
  if (mode === "voice") {
    return [{ name: industry.voice.name, monthly: industry.voice.monthly }];
  }
  return industry.desk.map((p: DeskPlan) => ({
    name: p.name,
    monthly: p.monthly,
  }));
}

export default function DemoModal({ open, onClose, selection }: DemoModalProps) {
  const router = useRouter();
  const [industryId, setIndustryId] = useState("clinics");
  const [mode, setMode] = useState<Mode>("full");
  const [planName, setPlanName] = useState("");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const options = useMemo(
    () => planOptions(industryId, mode),
    [industryId, mode],
  );

  useEffect(() => {
    if (!open || !selection) return;
    setIndustryId(selection.industryId);
    setMode(selection.mode);
    setPlanName(selection.planName);
    setSent(false);
    setErrors({});
  }, [open, selection]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0];

  function handleIndustryChange(id: string) {
    setIndustryId(id);
    const next = planOptions(id, mode);
    setPlanName(next.some((o) => o.name === planName) ? planName : next[0].name);
  }

  function handleModeChange(next: Mode) {
    setMode(next);
    const opts = planOptions(industryId, next);
    setPlanName(opts[0].name);
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!business.trim()) next.business = "Please enter your business name.";
    if (!city.trim()) next.city = "Please enter your city.";
    if (!/^\+?[\d\s-]{10,15}$/.test(whatsapp.trim()))
      next.whatsapp = "Please enter a valid WhatsApp number.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      "Hi ORYNTAL! I'd like to book a live demo of the 24/7 Digital Front-Desk.",
      `Industry: ${industry.label}`,
      `Plan: ${planName}`,
      `Mode: ${mode === "voice" ? "Voice-Only (100% Phone Calls)" : "Full Desk (Calls + Chats)"}`,
      `Name: ${name.trim()}`,
      `Business: ${business.trim()}`,
      `City: ${city.trim()}`,
      `WhatsApp: ${whatsapp.trim()}`,
    ].join("\n");

    const target = `/contact?interest=individual-services&topic=${
      mode === "voice" ? "voice-ai" : "chatbots"
    }&message=${encodeURIComponent(message)}`;
    onClose();
    router.push(target);
  }

  const selectedMonthly =
    options.find((o) => o.name === planName)?.monthly ??
    (mode === "voice" ? industry.voice.monthly : 0);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <m.div
            key="demo-overlay"
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden
          />
          <div className="fixed inset-0 z-[80] grid place-items-center p-4">
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Book a live demo"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-white p-6 shadow-pop sm:p-8"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close demo form"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-brand-wash hover:text-ink"
              >
                <X className="size-5" />
              </button>

              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto size-12 text-[#00B090]" />
                  <h3 className="mt-4 text-xl font-bold text-ink">
                    Demo request received
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    We&apos;ll reach out on WhatsApp to schedule your live demo.
                  </p>
                </div>
              ) : (
                <>
                  <p className="eyebrow">Book Live Demo</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                    See your 24/7 desk in action
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Pick your industry & plan — we&apos;ll demo it live on a call.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                          Industry
                        </span>
                        <select
                          value={industryId}
                          onChange={(e) => handleIndustryChange(e.target.value)}
                          className={inputClass}
                        >
                          {INDUSTRIES.map((i) => (
                            <option key={i.id} value={i.id}>
                              {i.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                          Plan
                        </span>
                        <select
                          value={planName}
                          onChange={(e) => setPlanName(e.target.value)}
                          className={inputClass}
                        >
                          {options.map((o) => (
                            <option key={o.name} value={o.name}>
                              {o.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                        Preferred Mode
                      </span>
                      <div className="grid grid-cols-2 gap-2 rounded-lg bg-brand-wash p-1">
                        {(
                          [
                            ["full", "Full Desk"],
                            ["voice", "Voice-Only"],
                          ] as [Mode, string][]
                        ).map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => handleModeChange(value)}
                            className={cn(
                              "rounded-md px-3 py-2 text-xs font-semibold transition-all",
                              mode === value
                                ? "bg-white text-brand shadow-sm"
                                : "text-muted hover:text-ink",
                            )}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                          Full Name *
                        </span>
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className={inputClass}
                        />
                        {errors.name && (
                          <span className="mt-1 block text-xs text-red-500">
                            {errors.name}
                          </span>
                        )}
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                          Business Name *
                        </span>
                        <input
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          placeholder="Clinic / brand name"
                          className={inputClass}
                        />
                        {errors.business && (
                          <span className="mt-1 block text-xs text-red-500">
                            {errors.business}
                          </span>
                        )}
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                          City *
                        </span>
                        <input
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Mumbai"
                          className={inputClass}
                        />
                        {errors.city && (
                          <span className="mt-1 block text-xs text-red-500">
                            {errors.city}
                          </span>
                        )}
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                          WhatsApp Number *
                        </span>
                        <input
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          inputMode="tel"
                          className={inputClass}
                        />
                        {errors.whatsapp && (
                          <span className="mt-1 block text-xs text-red-500">
                            {errors.whatsapp}
                          </span>
                        )}
                      </label>
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-brand-wash px-4 py-3 text-sm">
                      <span className="text-muted">Selected plan</span>
                      <span className="font-bold tabular-nums text-ink">
                        {formatINR(selectedMonthly)}/mo
                      </span>
                    </div>

                    <button type="submit" className="btn-primary w-full">
                      Request Live Demo
                    </button>
                    <p className="text-center text-xs text-muted">
                      No payment required. We&apos;ll WhatsApp you a demo slot.
                    </p>
                  </form>
                </>
              )}
            </m.div>
          </div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Headphones,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import DemoModal, { type DemoSelection } from "@/components/digital-workforce/DemoModal";
import Reveal from "@/components/Reveal";
import {
  FAQS,
  INDUSTRIES,
  INCLUDED_ITEMS,
  MAINTENANCE_ITEMS,
  ROI_ROWS,
  allVoicePlans,
  formatINR,
  type DeskPlan,
  type Industry,
  type Mockup,
  type Mode,
  type VoicePlan,
} from "@/components/digital-workforce/data";
import { cn } from "@/lib/cn";

const VALID_INDUSTRY_IDS = new Set(INDUSTRIES.map((i) => i.id));
const VALID_MODES = new Set<Mode>(["full", "voice"]);

const GREEN = "#00B090";
const AMBER_BG = "#FEF3C7";
const AMBER_TEXT = "#B45309";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* --------------------------------- Mockup -------------------------------- */

function Waveform() {
  const bars = [10, 16, 22, 14, 26, 18, 30, 20, 24, 14, 20, 12, 18, 10, 16, 22, 14, 20, 12, 16];
  return (
    <div className="flex h-8 items-center justify-center gap-[3px] rounded-lg bg-brand-wash/70 px-3 py-2">
      {bars.map((h, i) => (
        <span
          key={i}
          className="dw-wave-bar w-[3px] rounded-full bg-brand/70"
          style={{ height: `${h}px`, animationDelay: `${i * 0.06}s` }}
        />
      ))}
    </div>
  );
}

function PlanMockup({ mockup }: { mockup: Mockup }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line bg-brand-wash/60 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-brand text-white">
            <Headphones className="size-3" />
          </span>
          <p className="truncate text-[11px] font-bold text-ink">{mockup.title}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-muted">
          <span className="relative flex size-1.5">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
              style={{ background: GREEN }}
            />
            <span className="relative inline-flex size-1.5 rounded-full" style={{ background: GREEN }} />
          </span>
          {mockup.status}
        </span>
      </div>

      <div className="space-y-2 p-3.5">
        {mockup.blocks.map((b, i) => {
          switch (b.t) {
            case "in":
              return (
                <div key={i} className="max-w-[92%] rounded-xl rounded-tl-sm bg-brand-wash px-3 py-2">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-brand">{b.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-ink">{b.text}</p>
                </div>
              );
            case "out":
              return (
                <div key={i} className="ml-auto max-w-[92%] rounded-xl rounded-tr-sm bg-brand px-3 py-2">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-white/70">{b.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-white">{b.text}</p>
                </div>
              );
            case "call":
              return (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-lg border px-2.5 py-2"
                  style={{
                    borderColor: b.tone === "amber" ? "#FDE68A" : "#DADCE0",
                    background: b.tone === "amber" ? AMBER_BG : "#fff",
                  }}
                >
                  <Phone className="mt-0.5 size-3.5 shrink-0" style={{ color: b.tone === "amber" ? AMBER_TEXT : GREEN }} />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-ink">{b.label}</p>
                    <p className="text-[10.5px] leading-snug text-muted">{b.text}</p>
                  </div>
                </div>
              );
            case "ok":
              return (
                <div key={i} className="flex items-start gap-2 text-[11px] font-medium text-ink">
                  <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={3} style={{ color: GREEN }} />
                  <span className="leading-snug">{b.text}</span>
                </div>
              );
            case "warn":
              return (
                <div key={i} className="flex items-start gap-2 text-[11px] font-medium text-ink">
                  <AlertTriangle className="mt-0.5 size-3.5 shrink-0" style={{ color: AMBER_TEXT }} />
                  <span className="leading-snug">{b.text}</span>
                </div>
              );
            case "pill":
              return (
                <div key={i} className="flex justify-center">
                  <span
                    className="rounded-full px-2.5 py-1 text-[10px] font-bold"
                    style={{
                      background:
                        b.tone === "amber" ? AMBER_BG : b.tone === "brand" ? "rgb(var(--brand-wash-rgb))" : "rgba(0,176,144,0.12)",
                      color: b.tone === "amber" ? AMBER_TEXT : b.tone === "brand" ? "rgb(var(--brand-dark-rgb))" : "#007a63",
                    }}
                  >
                    {b.text}
                  </span>
                </div>
              );
            case "cal":
              return (
                <div key={i} className="flex items-start gap-2 rounded-lg border border-brand/25 bg-brand-wash/70 px-2.5 py-2">
                  <CalendarCheck className="mt-0.5 size-3.5 shrink-0 text-brand" />
                  <p className="text-[10.5px] font-semibold leading-snug text-ink">{b.text}</p>
                </div>
              );
            case "wave":
              return <Waveform key={i} />;
            case "stat":
              return (
                <div key={i} className="flex items-center justify-between rounded-lg border border-line bg-brand-wash/50 px-2.5 py-2">
                  <span className="text-[10px] font-semibold text-muted">{b.label}</span>
                  <span className="text-[11px] font-extrabold tabular-nums text-ink">{b.value}</span>
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

/* ---------------------------------- Hero --------------------------------- */

function FloatingPill({
  className,
  delay,
  children,
}: {
  className?: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      className={cn(
        "absolute z-10 flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-card",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
          style={{ background: GREEN }}
        />
        <span className="relative inline-flex size-2 rounded-full" style={{ background: GREEN }} />
      </span>
      {children}
    </m.div>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Back card — calendar */}
      <m.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="absolute -right-4 top-16 hidden w-56 rotate-3 rounded-2xl border border-line bg-white p-4 shadow-pop sm:block"
      >
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
          <CalendarCheck className="size-3.5 text-brand" /> Tomorrow · Clinic Desk
        </p>
        <div className="mt-2.5 space-y-1.5">
          {["9:00 AM — Follow-up call", "11:30 AM — Dr. Mehta consult", "4:00 PM — New patient"].map((s, i) => (
            <div
              key={s}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-[10.5px] font-medium",
                i === 1 ? "bg-brand text-white" : "bg-brand-wash/70 text-muted",
              )}
            >
              {s}
            </div>
          ))}
        </div>
      </m.div>

      {/* Main card — conversation */}
      <m.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-2xl border border-white/15 bg-white/95 p-5 shadow-pop backdrop-blur"
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-white">
              <Headphones className="size-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">ClinicCare FrontDesk Pro</p>
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <span className="size-1.5 rounded-full" style={{ background: GREEN }} />
                Live · answering calls now
              </p>
            </div>
          </div>
          <span className="rounded-full bg-brand-wash px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">
            Desk Active
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-brand-wash px-3.5 py-2.5 text-[13px] text-ink">
            <p className="font-semibold text-brand">Patient (WhatsApp)</p>
            <p className="mt-0.5">Do you have a slot for a skin consultation tomorrow?</p>
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2.5 text-[13px] text-white">
            <p className="font-semibold">24/7 Desk</p>
            <p className="mt-0.5">
              Yes! Dr. Sharma has 4:30 PM or 6:00 PM tomorrow. Which works for you?
            </p>
          </div>
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-brand-wash px-3.5 py-2.5 text-[13px] text-ink">
            <p className="font-semibold text-brand">Voice Call · 48 sec</p>
            <p className="mt-0.5">Booked: Skin consultation, tomorrow 4:30 PM. Confirmed on calendar.</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-white px-3.5 py-2.5 text-[11px] font-medium text-muted">
          <span className="flex items-center gap-1.5">
            <Zap className="size-3.5" style={{ color: GREEN }} />
            Synced to calendar · Lead #2481
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            Replied in 8s
          </span>
        </div>
      </m.div>

      <FloatingPill className="-left-4 top-8 sm:-left-10" delay={0.9}>
        <Phone className="size-3.5" style={{ color: GREEN }} />
        Call Answered in 2 Rings
      </FloatingPill>
      <FloatingPill className="-right-3 top-1/2 sm:-right-8" delay={1.3}>
        <CalendarCheck className="size-3.5" style={{ color: GREEN }} />
        Slot Booked: 4:30 PM
      </FloatingPill>
      <FloatingPill className="-bottom-5 left-6" delay={1.7}>
        <Sparkles className="size-3.5" style={{ color: GREEN }} />
        WhatsApp Lead Qualified
      </FloatingPill>
    </div>
  );
}

function Hero({ onDemo }: { onDemo: (sel: DemoSelection) => void }) {
  return (
    <section className="relative overflow-hidden text-white">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #1F1346 0%, #2F1C6A 55%, #1F1346 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -right-32 -top-32 size-[480px] rounded-full opacity-30 blur-3xl"
        style={{ background: "#673DE6" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-24 size-[420px] rounded-full opacity-25 blur-3xl"
        style={{ background: "#8b6cff" }}
      />

      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <m.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide backdrop-blur"
          >
            <Sparkles className="size-3.5" />
            Built for Growing Indian Businesses
          </m.span>

          <m.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            Never Miss a Call, Inquiry, or Follow-Up Again.
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Your 24/7 Digital Front-Desk &amp; Follow-Up Team that answers calls
            in 2 rings, qualifies leads on WhatsApp &amp; social channels, and
            fills your calendar — at less than the cost of one staff member.
          </m.p>

          <m.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-6 space-y-2.5"
          >
            {[
              "Replies in under 15 seconds (24/7)",
              "Zero staff turnover — goes live in 5–7 days",
              "Works across Phone Calls, WhatsApp, Instagram, Facebook & Reddit",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-medium text-white/90">
                <span
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
                  style={{ background: "rgba(0,176,144,0.18)" }}
                >
                  <Check className="size-3" strokeWidth={3} style={{ color: "#4fe3c1" }} />
                </span>
                {item}
              </li>
            ))}
          </m.ul>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <button
              type="button"
              onClick={() =>
                onDemo({
                  industryId: "clinics",
                  planName: "ClinicCare FrontDesk Pro",
                  mode: "full",
                })
              }
              className="btn-primary !bg-white !text-brand hover:!bg-brand-wash"
            >
              Book Live Demo
              <ArrowRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("industry-plans")}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10"
            >
              See Industry Plans
              <ArrowRight className="size-4" />
            </button>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="pb-10 lg:pb-0"
        >
          <HeroMockup />
        </m.div>
      </div>

      {/* Trust strip */}
      <div className="relative border-t border-white/10 bg-black/10">
        <div className="container-x grid grid-cols-2 gap-6 py-6 sm:grid-cols-4">
          {[
            ["24/7", "Always on, never on leave"],
            ["< 15 sec", "Average first response"],
            ["5", "Industry-trained desks"],
            ["0", "Staff attrition or re-training"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold tabular-nums tracking-tight">{value}</p>
              <p className="mt-0.5 text-xs text-white/60">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Pricing cards ---------------------------- */

function ChannelBadges({ channels }: { channels: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {channels.map((c) => (
        <span
          key={c}
          className="rounded-full border border-line bg-brand-wash px-2.5 py-1 text-[11px] font-semibold text-brand-dark"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

function IncludedChecklist() {
  return (
    <div className="mt-5 rounded-xl border border-line bg-brand-wash/50 p-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
        Included in Monthly Maintenance
      </p>
      <ul className="mt-2.5 space-y-1.5">
        {INCLUDED_ITEMS.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[12px] font-medium text-ink">
            <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={3} style={{ color: GREEN }} />
            {item}
          </li>
        ))}
        <li className="flex items-start gap-2 text-[12px] font-medium text-muted">
          <span className="mt-0.5 grid size-3.5 shrink-0 place-items-center">
            <X className="size-3" strokeWidth={3} style={{ color: "#DC2626" }} />
          </span>
          Excluded: Token Charges Only
        </li>
      </ul>
    </div>
  );
}

function PricingBlock({ setup, monthly }: { setup: number; monthly: number }) {
  return (
    <div className="mt-4">
      <div className="flex items-end gap-1.5">
        <span className="text-3xl font-extrabold tabular-nums tracking-tight text-ink">
          {formatINR(monthly)}
        </span>
        <span className="pb-1 text-xs font-medium text-muted">/mo</span>
      </div>
      <p className="mt-1 text-xs text-muted">
        + {formatINR(setup)} one-time setup &amp; system training
      </p>
      <span
        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold"
        style={{ background: AMBER_BG, color: AMBER_TEXT }}
      >
        Excluded: Token Charges Only
      </span>
    </div>
  );
}

function DeskCard({
  plan,
  industry,
  onDemo,
}: {
  plan: DeskPlan;
  industry: Industry;
  onDemo: (sel: DemoSelection) => void;
}) {
  const flagship = plan.tier === "flagship";
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        flagship ? "border-2 border-brand pt-7" : "border-line",
      )}
    >
      {flagship && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-cta">
          Most Popular
        </span>
      )}
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        {plan.tier === "entry" ? "Entry" : plan.tier === "flagship" ? "Flagship" : "Growth"}
      </p>
      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-ink">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted">{plan.bestFor}</p>

      <div className="mt-4">
        <PlanMockup mockup={plan.mockup} />
      </div>

      <PricingBlock setup={plan.setup} monthly={plan.monthly} />

      <button
        type="button"
        onClick={() =>
          onDemo({ industryId: industry.id, planName: plan.name, mode: "full" })
        }
        className={cn("mt-5 w-full", flagship ? "btn-primary" : "btn-secondary")}
      >
        Book Live Demo
        <ArrowRight className="size-4" />
      </button>

      <div className="my-5 border-t border-line" />

      <ChannelBadges channels={plan.channels} />

      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
        Core Team Capabilities
      </p>
      <ul className="mt-2 space-y-1.5">
        {plan.roles.map((r) => (
          <li key={r} className="flex items-start gap-2 text-sm font-medium text-ink">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: GREEN }} />
            {r}
          </li>
        ))}
      </ul>

      <IncludedChecklist />
    </div>
  );
}

function VoiceCard({
  industry,
  onDemo,
}: {
  industry: Industry;
  onDemo: (sel: DemoSelection) => void;
}) {
  const v = industry.voice;
  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-brand bg-white shadow-lift">
      <div
        className="px-6 py-4 text-white sm:px-8"
        style={{ background: "linear-gradient(120deg, #1F1346, #2F1C6A)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Pure Voice-Only Calling Desk
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{v.name}</h3>
          </div>
          <span
            className="rounded-full px-3 py-1.5 text-[11px] font-bold"
            style={{ background: AMBER_BG, color: AMBER_TEXT }}
          >
            100% Phone Calls · No Chats
          </span>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="flex items-end gap-1.5">
            <span className="text-4xl font-extrabold tabular-nums tracking-tight text-ink">
              {formatINR(v.monthly)}
            </span>
            <span className="pb-1.5 text-sm font-medium text-muted">/mo</span>
          </div>
          <p className="mt-1.5 text-sm text-muted">
            + {formatINR(v.setup)} one-time setup &amp; system training
          </p>
          <span
            className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
            style={{ background: "rgba(0,176,144,0.12)", color: "#007a63" }}
          >
            <Phone className="size-3.5" style={{ color: GREEN }} />
            Includes up to {v.minutes.toLocaleString("en-IN")} calling mins/mo
          </span>

          <button
            type="button"
            onClick={() => onDemo({ industryId: industry.id, planName: v.name, mode: "voice" })}
            className="btn-primary mt-6 w-full"
          >
            Book Live Demo
            <ArrowRight className="size-4" />
          </button>

          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
            Core Team Capabilities
          </p>
          <ul className="mt-2 space-y-1.5">
            {v.roles.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm font-medium text-ink">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: GREEN }} />
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <PlanMockup mockup={v.mockup} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-line bg-brand-wash/60 p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand">
              <Phone className="size-3.5" /> Inbound Flow
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{v.inbound}</p>
          </div>
          <div className="rounded-xl border border-line bg-brand-wash/60 p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand">
              <Phone className="size-3.5" /> Outbound Flow
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{v.outbound}</p>
          </div>
          <IncludedChecklist />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Switchers -------------------------------- */

function IndustryTabs({
  industry,
  onChange,
}: {
  industry: Industry;
  onChange: (id: string) => void;
}) {
  return (
    <div className="hidden lg:flex">
      <div className="relative mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-line bg-white p-1.5 shadow-card">
        {INDUSTRIES.map((i) => {
          const active = i.id === industry.id;
          return (
            <button
              key={i.id}
              type="button"
              onClick={() => onChange(i.id)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5",
                active ? "text-white" : "text-muted hover:text-ink",
              )}
            >
              {active && (
                <m.span
                  layoutId="industry-pill"
                  className="absolute inset-0 rounded-full bg-brand"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{i.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function IndustrySelect({
  industry,
  onChange,
}: {
  industry: Industry;
  onChange: (id: string) => void;
}) {
  return (
    <div className="mx-auto w-full max-w-sm lg:hidden">
      <label
        htmlFor="industry-select"
        className="mb-1.5 block text-center text-xs font-bold uppercase tracking-[0.14em] text-muted"
      >
        Select Your Industry:
      </label>
      <div className="relative">
        <select
          id="industry-select"
          value={industry.id}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-line bg-white px-4 py-3 pr-10 text-sm font-semibold text-ink shadow-card outline-none transition focus:border-brand/50 focus:ring-2 focus:ring-brand/20"
        >
          {INDUSTRIES.map((i) => (
            <option key={i.id} value={i.id}>
              {i.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}

function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div className="mx-auto mt-5 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-line bg-white p-1.5 shadow-card">
      {(
        [
          ["full", "Full Desk: Calls + Chats"],
          ["voice", "Voice-Only: 100% Phone Calls (No Chats)"],
        ] as [Mode, string][]
      ).map(([value, label]) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            className={cn(
              "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:text-sm",
              active ? "text-white" : "text-muted hover:text-ink",
            )}
          >
            {active && (
              <m.span
                layoutId="mode-pill"
                className="absolute inset-0 rounded-full bg-brand-dark"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------- Sections -------------------------------- */

function IndustryShowcase({
  industry,
  mode,
  onIndustry,
  onMode,
  onDemo,
}: {
  industry: Industry;
  mode: Mode;
  onIndustry: (id: string) => void;
  onMode: (m: Mode) => void;
  onDemo: (sel: DemoSelection) => void;
}) {
  return (
    <section id="industry-plans" className="scroll-mt-20 bg-brand-wash py-16 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">24/7 Workforce</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Choose Your Industry to View Your Desk Plans
          </h2>
          <p className="mt-3 text-muted">
            Pick a category, pick a mode, pick a plan — book a live demo. No
            checkout, no pressure.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <IndustryTabs industry={industry} onChange={onIndustry} />
          <IndustrySelect industry={industry} onChange={onIndustry} />
        </Reveal>

        <Reveal delay={0.12}>
          <ModeToggle mode={mode} onChange={onMode} />
        </Reveal>

        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={`${industry.id}-${mode}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              {mode === "full" ? (
                <div className="grid gap-6 lg:grid-cols-3">
                  {industry.desk.map((plan) => (
                    <DeskCard
                      key={plan.id}
                      plan={plan}
                      industry={industry}
                      onDemo={onDemo}
                    />
                  ))}
                </div>
              ) : (
                <VoiceCard industry={industry} onDemo={onDemo} />
              )}
            </m.div>
          </AnimatePresence>
        </div>

        {mode === "full" && (
          <Reveal delay={0.1} className="mt-8">
            <button
              type="button"
              onClick={() => onMode("voice")}
              className="group mx-auto flex w-full max-w-3xl items-center justify-between gap-4 rounded-xl border border-brand/25 bg-white px-5 py-4 text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lift sm:px-6"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-ink">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-wash text-brand">
                  <Phone className="size-4" />
                </span>
                Want zero chats and 100% phone call handling? Switch to{" "}
                <span className="font-bold text-brand">Voice-Only</span> for{" "}
                {industry.short} →
              </span>
              <ArrowRight className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        )}

        {mode === "voice" && (
          <div className="mt-10">
            <Reveal>
              <p className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                All 5 Voice-Only Setups
              </p>
            </Reveal>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {allVoicePlans().map(({ industry: ind, plan: v }, idx) => {
                const active = ind.id === industry.id;
                return (
                  <Reveal key={v.id} delay={idx * 0.05}>
                    <button
                      type="button"
                      onClick={() => {
                        onIndustry(ind.id);
                        onMode("voice");
                      }}
                      className={cn(
                        "flex h-full w-full flex-col rounded-xl border bg-white p-4 text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lift",
                        active ? "border-2 border-brand" : "border-line",
                      )}
                    >
                      <p className="text-xs font-semibold text-muted">{ind.short}</p>
                      <p className="mt-1 text-sm font-bold leading-snug text-ink">{v.name}</p>
                      <p className="mt-2 text-lg font-extrabold tabular-nums text-ink">
                        {formatINR(v.monthly)}
                        <span className="text-xs font-medium text-muted">/mo</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        + {formatINR(v.setup)} setup · {v.minutes.toLocaleString("en-IN")} mins
                      </p>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function MaintenanceSection() {
  const icons: LucideIcon[] = [TrendingUp, Zap, CalendarCheck, Check, ShieldCheck, Clock, Users];
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Monthly Maintenance</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Everything Included in Your Monthly Maintenance — With Zero Hidden
            Tech Headaches
          </h2>
          <p className="mt-3 text-muted">
            One monthly fee covers the desk, the tuning, the updates, and the
            uptime. You never touch a server bill.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MAINTENANCE_ITEMS.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <Reveal key={item.title} delay={(idx % 4) * 0.06}>
                <div className="card card-hover h-full p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
          {/* 8th cell — exclusion callout */}
          <Reveal delay={0.18}>
            <div
              className="flex h-full flex-col justify-center rounded-2xl border-2 p-5"
              style={{ borderColor: "#F59E0B", background: AMBER_BG }}
            >
              <p className="flex items-center gap-2 text-sm font-bold" style={{ color: AMBER_TEXT }}>
                <Wallet className="size-4" />
                What&apos;s Excluded? Only Token Charges.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "#92400E" }}>
                Usage-based conversation/processing tokens are billed
                transparently on actual consumption — no hidden setup surprises.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function RoiTable() {
  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-white shadow-card md:block">
        <div className="grid grid-cols-[1.1fr_1fr_1.1fr] border-b border-line bg-brand-wash/70 text-xs font-bold uppercase tracking-wide text-muted">
          <div className="px-5 py-3.5">Comparison</div>
          <div className="px-5 py-3.5">Traditional Front-Desk / Telecaller</div>
          <div className="px-5 py-3.5 text-brand">ORYNTAL 24/7 Smart Workforce</div>
        </div>
        {ROI_ROWS.map(([label, staff, desk], idx) => (
          <div
            key={label}
            className={cn(
              "grid grid-cols-[1.1fr_1fr_1.1fr] text-sm",
              idx !== ROI_ROWS.length - 1 && "border-b border-line",
            )}
          >
            <div className="px-5 py-4 font-semibold text-ink">{label}</div>
            <div className="px-5 py-4 text-muted">{staff}</div>
            <div className="flex items-start gap-2 px-5 py-4 font-medium text-ink">
              <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} style={{ color: GREEN }} />
              {desk}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 md:hidden">
        {ROI_ROWS.map(([label, staff, desk]) => (
          <div key={label} className="rounded-xl border border-line bg-white p-4 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p>
            <div className="mt-3 space-y-2 text-sm">
              <p className="text-muted">
                <span className="font-semibold text-ink">Staff: </span>
                {staff}
              </p>
              <p className="flex items-start gap-2 font-medium text-ink">
                <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} style={{ color: GREEN }} />
                <span>
                  <span className="font-semibold text-brand">24/7 Desk: </span>
                  {desk}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function RoiSection() {
  return (
    <section className="bg-brand-wash py-16 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">The Math</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why Pay ₹22,000/mo for 9-to-6 Staff Turnover?
          </h2>
          <p className="mt-3 text-muted">
            One missed evening call or Sunday WhatsApp enquiry can be worth more
            than a month of your digital front-desk.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <RoiTable />
        </Reveal>
      </div>
    </section>
  );
}

function TimelineSection() {
  const steps = [
    {
      icon: ShieldCheck,
      step: "Step 1 · Day 1",
      title: "Missed-Lead Audit",
      text: "We analyse your last 30 days of calls, chats & enquiries to quantify exactly how much revenue is leaking — free, before you commit.",
    },
    {
      icon: Sparkles,
      step: "Step 2 · Days 2–5",
      title: "Custom Desk Setup & Integrations",
      text: "We tune your desk on your services, pricing, FAQs and tone, then connect calls, WhatsApp, calendars and CRM end-to-end.",
    },
    {
      icon: Zap,
      step: "Step 3 · Day 6–7",
      title: "Go Live & Dashboard Control",
      text: "Your desk answers every channel. Monitor conversations, approve script changes, and pull reports from your phone dashboard.",
    },
  ];
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Go-Live in 5–7 Days</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            From signed proposal to live desk
          </h2>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {steps.map((s, idx) => (
            <Reveal key={s.title} delay={idx * 0.08}>
              <div className="card card-hover h-full p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-brand text-white">
                  <s.icon className="size-5" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-brand">{s.step}</p>
                <h3 className="mt-1.5 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection({
  industry,
  mode,
  onDemo,
}: {
  industry: Industry;
  mode: Mode;
  onDemo: (sel: DemoSelection) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <section className="bg-brand-wash py-16 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Questions Indian Businesses Ask Us
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {FAQS.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <Reveal key={f.q} delay={idx * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden rounded-xl border bg-white transition-colors",
                    open ? "border-brand/40 shadow-card" : "border-line",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-ink sm:text-base">{f.q}</span>
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 text-brand transition-transform duration-300",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Final CTA banner */}
        <Reveal delay={0.1} className="mx-auto mt-16 max-w-5xl">
          <div
            className="relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white sm:px-12"
            style={{ background: "linear-gradient(120deg, #1F1346, #2F1C6A 60%, #673DE6)" }}
          >
            <div
              aria-hidden
              className="absolute -right-20 -top-20 size-72 rounded-full opacity-25 blur-3xl"
              style={{ background: "#8b6cff" }}
            />
            <Users className="relative mx-auto size-8 text-white/70" />
            <h2 className="relative mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Your next customer is calling right now.
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-white/75">
              Book a free live demo and watch your 24/7 desk answer a real
              enquiry — in under 30 minutes.
            </p>
            <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  onDemo({
                    industryId: industry.id,
                    planName:
                      mode === "voice"
                        ? industry.voice.name
                        : industry.desk.find((p) => p.tier === "flagship")?.name ??
                          industry.desk[0].name,
                    mode,
                  })
                }
                className="btn-primary !bg-white !text-brand hover:!bg-brand-wash"
              >
                Book Live Demo
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Page ---------------------------------- */

export default function DigitalWorkforceClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialIndustry = searchParams.get("industry");
  const initialMode = searchParams.get("mode");
  const [industryId, setIndustryId] = useState(
    VALID_INDUSTRY_IDS.has(initialIndustry ?? "")
      ? (initialIndustry as string)
      : INDUSTRIES[0].id,
  );
  const [mode, setMode] = useState<Mode>(
    VALID_MODES.has(initialMode as Mode) ? (initialMode as Mode) : "full",
  );
  const [demo, setDemo] = useState<{ open: boolean; selection: DemoSelection | null }>({
    open: false,
    selection: null,
  });

  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0];

  const selectIndustry = useCallback(
    (id: string) => {
      setIndustryId(id);
      const params = new URLSearchParams(searchParams.toString());
      params.set("industry", id);
      router.replace(`/digital-workforce?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  const selectMode = useCallback(
    (m: Mode) => {
      setMode(m);
      const params = new URLSearchParams(searchParams.toString());
      params.set("mode", m);
      router.replace(`/digital-workforce?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  // Keep state in sync if the user navigates with browser back/forward.
  useEffect(() => {
    const ind = searchParams.get("industry");
    const mod = searchParams.get("mode");
    if (ind && VALID_INDUSTRY_IDS.has(ind) && ind !== industryId) setIndustryId(ind);
    if (mod && VALID_MODES.has(mod as Mode) && mod !== mode) setMode(mod as Mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const openDemo = useCallback((selection: DemoSelection) => {
    setDemo({ open: true, selection });
  }, []);

  return (
    <>
      <Hero onDemo={openDemo} />
      <IndustryShowcase
        industry={industry}
        mode={mode}
        onIndustry={selectIndustry}
        onMode={selectMode}
        onDemo={openDemo}
      />
      <MaintenanceSection />
      <RoiSection />
      <TimelineSection />
      <FaqSection industry={industry} mode={mode} onDemo={openDemo} />
      <DemoModal
        open={demo.open}
        onClose={() => setDemo((d) => ({ ...d, open: false }))}
        selection={demo.selection}
      />
    </>
  );
}

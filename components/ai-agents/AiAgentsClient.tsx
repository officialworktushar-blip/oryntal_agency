"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Headphones,
  MessageCircle,
  Phone,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import DemoModal from "@/components/ai-agents/DemoModal";
import Reveal from "@/components/Reveal";
import {
  FAQS,
  INDUSTRIES,
  allVoiceAgents,
  formatINR,
  type Industry,
  type Mode,
  type OmniAgent,
} from "@/components/ai-agents/data";
import { cn } from "@/lib/cn";

type DemoSelection = {
  industryId: string;
  agentName: string;
  mode: Mode;
};

const VALID_INDUSTRY_IDS = new Set(INDUSTRIES.map((i) => i.id));

const GREEN = "#00B090";
const AMBER_BG = "#FEF3C7";
const AMBER_TEXT = "#B45309";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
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
        <span
          className="relative inline-flex size-2 rounded-full"
          style={{ background: GREEN }}
        />
      </span>
      {children}
    </m.div>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <m.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-2xl border border-white/15 bg-white/95 p-5 shadow-pop backdrop-blur"
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-white">
              <Headphones className="size-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">ClinicCare FrontDesk AI</p>
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <span className="size-1.5 rounded-full" style={{ background: GREEN }} />
                Live · answering calls now
              </p>
            </div>
          </div>
          <span className="rounded-full bg-brand-wash px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">
            AI Active
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-brand-wash px-3.5 py-2.5 text-[13px] text-ink">
            <p className="font-semibold text-brand">Patient (WhatsApp)</p>
            <p className="mt-0.5">Do you have a slot for skin consultation tomorrow?</p>
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2.5 text-[13px] text-white">
            <p className="font-semibold">AI Agent</p>
            <p className="mt-0.5">
              Yes! Dr. Sharma has 4:30 PM or 6:00 PM tomorrow. Which works for you?
            </p>
          </div>
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-brand-wash px-3.5 py-2.5 text-[13px] text-ink">
            <p className="font-semibold text-brand">Voice Call · 48 sec</p>
            <p className="mt-0.5">Booked: Skin consultation, tomorrow 4:30 PM. Confirmed via SMS.</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-white px-3.5 py-2.5 text-[11px] font-medium text-muted">
          <span className="flex items-center gap-1.5">
            <Zap className="size-3.5" style={{ color: GREEN }} />
            Synced to CRM · Lead #2481
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            Replied in 8s
          </span>
        </div>
      </m.div>

      <FloatingPill className="-left-4 top-8 sm:-left-10" delay={0.9}>
        <Phone className="size-3.5" style={{ color: GREEN }} />
        Call Answered in 2 sec
      </FloatingPill>
      <FloatingPill className="-right-3 top-1/2 sm:-right-8" delay={1.3}>
        <CalendarCheck className="size-3.5" style={{ color: GREEN }} />
        Site Visit Booked: 4:30 PM
      </FloatingPill>
      <FloatingPill className="-bottom-5 left-6" delay={1.7}>
        <MessageCircle className="size-3.5" style={{ color: GREEN }} />
        WhatsApp Lead Qualified
      </FloatingPill>
    </div>
  );
}

function Hero() {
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
            Built for High-Growth Indian Businesses
          </m.span>

          <m.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            Never Miss a Call, Chat, or Follow-Up Again.
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            24/7 Industry-Trained AI Receptionists &amp; Follow-Up Teams that
            qualify leads, book appointments, and stop revenue leakage — at
            less than the cost of one front-desk employee.
          </m.p>

          <m.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-6 space-y-2.5"
          >
            {[
              "Replies in under 15 seconds (24/7/365)",
              "Handles AI Voice Calls, WhatsApp, Instagram, Facebook & Reddit Intent",
              "Zero staff attrition — goes live in 5–7 days",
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
              onClick={() => scrollToId("ai-workforce")}
              className="btn-primary !bg-white !text-brand hover:!bg-brand-wash"
            >
              Book Live AI Demo
              <ArrowRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("industry-plans")}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10"
            >
              Explore Industry Plans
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
            ["24/7/365", "Always on, never on leave"],
            ["< 15 sec", "Average first response"],
            ["5", "Industry-trained AI teams"],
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

/* ------------------------------ Pricing card ----------------------------- */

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

function OmniCard({
  agent,
  industry,
  onDemo,
}: {
  agent: OmniAgent;
  industry: Industry;
  onDemo: (sel: DemoSelection) => void;
}) {
  const flagship = agent.tier === "flagship";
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
        {agent.tier === "entry" ? "Entry" : agent.tier === "flagship" ? "Flagship" : "Growth"}
      </p>
      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-ink">{agent.name}</h3>
      <p className="mt-1 text-sm text-muted">{agent.bestFor}</p>

      <span
        className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
        style={{ background: "rgba(0,176,144,0.12)", color: "#007a63" }}
      >
        <Check className="size-3" strokeWidth={3} style={{ color: GREEN }} />
        {agent.badge}
      </span>

      <div className="mt-4 flex items-end gap-1.5">
        <span className="text-3xl font-extrabold tabular-nums tracking-tight text-ink">
          {formatINR(agent.monthly)}
        </span>
        <span className="pb-1 text-xs font-medium text-muted">/mo</span>
      </div>
      <p className="mt-1 text-xs text-muted">
        + {formatINR(agent.setup)} one-time setup &amp; AI training
      </p>

      <button
        type="button"
        onClick={() => onDemo({ industryId: industry.id, agentName: agent.name, mode: "omnichannel" })}
        className={cn(
          "mt-5 w-full",
          flagship ? "btn-primary" : "btn-secondary",
        )}
      >
        Book Live Demo
        <ArrowRight className="size-4" />
      </button>

      <div className="my-5 border-t border-line" />

      <ChannelBadges channels={agent.channels} />

      <ul className="mt-4 space-y-2.5">
        {agent.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
            <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} style={{ color: GREEN }} />
            {f}
          </li>
        ))}
      </ul>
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
              Pure Voice-Only AI Calling System
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{v.name}</h3>
          </div>
          <span
            className="rounded-full px-3 py-1.5 text-[11px] font-bold"
            style={{ background: AMBER_BG, color: AMBER_TEXT }}
          >
            Zero WhatsApp/Meta API Needed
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
            + {formatINR(v.setup)} one-time setup &amp; AI training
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
            onClick={() => onDemo({ industryId: industry.id, agentName: v.name, mode: "voice" })}
            className="btn-primary mt-6 w-full"
          >
            Book Live Demo
            <ArrowRight className="size-4" />
          </button>

          <ul className="mt-6 space-y-2.5">
            {v.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} style={{ color: GREEN }} />
                {f}
              </li>
            ))}
          </ul>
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
              <Radio className="size-3.5" /> Outbound Flow
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{v.outbound}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Sections -------------------------------- */

function IndustryTabs({
  industry,
  onChange,
}: {
  industry: Industry;
  onChange: (id: string) => void;
}) {
  return (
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
  );
}

function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div className="mx-auto mt-5 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-line bg-white p-1.5 shadow-card">
      {(
        [
          ["omnichannel", "Omnichannel: Calls + WhatsApp + Social"],
          ["voice", "Pure Voice-Only: 100% Phone Calls (No Chats)"],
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
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

function RoiTable() {
  const rows = [
    ["Monthly Cost", "₹18,000 – ₹25,000 / person", "₹7,999 – ₹17,000 / full AI team"],
    ["Working Hours", "9 AM – 6 PM (Misses evenings & Sundays)", "24/7/365 Active"],
    ["Lead Response Time", "15 mins – 4 hours", "Under 15 seconds"],
    ["Attrition & Re-training", "Leaves every 3–6 months", "Zero attrition, consistent tone"],
    ["Multi-Channel Coverage", "1 call at a time", "Simultaneous Calls + WhatsApp + IG + FB"],
  ];
  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-white shadow-card md:block">
        <div className="grid grid-cols-[1.1fr_1fr_1.1fr] border-b border-line bg-brand-wash/70 text-xs font-bold uppercase tracking-wide text-muted">
          <div className="px-5 py-3.5">Comparison</div>
          <div className="px-5 py-3.5">Traditional Front-Desk</div>
          <div className="px-5 py-3.5 text-brand">ORYNTAL AI Workforce</div>
        </div>
        {rows.map(([label, staff, ai], idx) => (
          <div
            key={label}
            className={cn(
              "grid grid-cols-[1.1fr_1fr_1.1fr] text-sm",
              idx !== rows.length - 1 && "border-b border-line",
            )}
          >
            <div className="px-5 py-4 font-semibold text-ink">{label}</div>
            <div className="px-5 py-4 text-muted">{staff}</div>
            <div className="flex items-start gap-2 px-5 py-4 font-medium text-ink">
              <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} style={{ color: GREEN }} />
              {ai}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {rows.map(([label, staff, ai]) => (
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
                  <span className="font-semibold text-brand">AI: </span>
                  {ai}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function AiAgentsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialParam = searchParams.get("industry");
  const [industryId, setIndustryId] = useState(
    VALID_INDUSTRY_IDS.has(initialParam ?? "") ? (initialParam as string) : INDUSTRIES[0].id,
  );
  const [mode, setMode] = useState<Mode>("omnichannel");
  const [demo, setDemo] = useState<{ open: boolean; selection: DemoSelection | null }>({
    open: false,
    selection: null,
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0];

  const selectIndustry = useCallback(
    (id: string) => {
      setIndustryId(id);
      const params = new URLSearchParams(searchParams.toString());
      params.set("industry", id);
      router.replace(`/ai-agents?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  // Keep state in sync if the user navigates with browser back/forward.
  useEffect(() => {
    const param = searchParams.get("industry");
    if (param && VALID_INDUSTRY_IDS.has(param) && param !== industryId) {
      setIndustryId(param);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const openDemo = useCallback((selection: DemoSelection) => {
    setDemo({ open: true, selection });
  }, []);

  return (
    <>
      <Hero />

      {/* Section 2 — Industry showcase */}
      <section id="ai-workforce" className="scroll-mt-20 bg-brand-wash py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">AI Workforce</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Choose Your Industry to View Your AI Team
            </h2>
            <p className="mt-3 text-muted">
              Pre-trained on {industry.label.toLowerCase()} workflows — pick a
              mode, pick a plan, book a live demo. No checkout, no pressure.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <IndustryTabs industry={industry} onChange={selectIndustry} />
          </Reveal>

          <Reveal delay={0.12}>
            <ModeToggle mode={mode} onChange={setMode} />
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
                {mode === "omnichannel" ? (
                  <div className="grid gap-6 lg:grid-cols-3">
                    {industry.omni.map((agent) => (
                      <OmniCard
                        key={agent.id}
                        agent={agent}
                        industry={industry}
                        onDemo={openDemo}
                      />
                    ))}
                  </div>
                ) : (
                  <VoiceCard industry={industry} onDemo={openDemo} />
                )}
              </m.div>
            </AnimatePresence>
          </div>

          {mode === "omnichannel" && (
            <Reveal delay={0.1} className="mt-8">
              <button
                type="button"
                onClick={() => setMode("voice")}
                className="group mx-auto flex w-full max-w-3xl items-center justify-between gap-4 rounded-xl border border-brand/25 bg-white px-5 py-4 text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lift sm:px-6"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-ink">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-wash text-brand">
                    <Phone className="size-4" />
                  </span>
                  Prefer zero WhatsApp/chat setups? Switch to our{" "}
                  <span className="font-bold text-brand">Pure Voice-Only AI Calling System</span>{" "}
                  for {industry.short} →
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
                {allVoiceAgents().map((v, idx) => {
                  const ind = INDUSTRIES.find((i) => i.voice.id === v.id)!;
                  const active = ind.id === industry.id;
                  return (
                    <Reveal key={v.id} delay={idx * 0.05}>
                      <button
                        type="button"
                        onClick={() => {
                          selectIndustry(ind.id);
                          setMode("voice");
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

      {/* Section 3 — ROI comparison */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">The Math</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Why Pay ₹22,000/mo for 9-to-6 Staff Attrition?
            </h2>
            <p className="mt-3 text-muted">
              One missed evening call or Sunday WhatsApp enquiry can be worth
              more than a month of AI.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
            <RoiTable />
          </Reveal>
        </div>
      </section>

      {/* Section 4 — Go-live timeline + transparency */}
      <section className="bg-brand-wash py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Go-Live in 5–7 Days</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              From signed proposal to live AI team
            </h2>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                step: "Step 1 · Day 1",
                title: "Missed-Lead Audit",
                text: "We analyze your last 30 days of calls, chats & enquiries to quantify exactly how much revenue is leaking — free, before you commit.",
              },
              {
                icon: Sparkles,
                step: "Step 2 · Days 2–5",
                title: "Custom AI Training & Integrations",
                text: "We train your agents on your services, pricing, FAQs and tone, then connect WhatsApp, calls, CRM and calendars end-to-end.",
              },
              {
                icon: Zap,
                step: "Step 3 · Day 6–7",
                title: "Go Live & Dashboard Control",
                text: "Your AI team answers every channel. Monitor conversations, approve script changes, and pull reports from your phone dashboard.",
              },
            ].map((s, idx) => (
              <Reveal key={s.title} delay={idx * 0.08}>
                <div className="card h-full p-6">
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

          <Reveal delay={0.15} className="mx-auto mt-10 max-w-4xl">
            <div className="rounded-2xl border border-amber-200 bg-[#FFFBEB] p-6 sm:p-7">
              <p className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
                <Wallet className="size-4" />
                Commercial Transparency — read before you sign
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#78350F]/90">
                <li className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#B45309]" />
                  Official Meta WhatsApp API conversation charges are billed by Meta directly and are not included in the monthly fee.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#B45309]" />
                  Voice minutes beyond your bundled quota are billed at actuals (typically ₹5–₹6/min) on your monthly invoice.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#B45309]" />
                  External CRM, calendar, and inventory tool subscriptions remain billed by their respective providers.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#B45309]" />
                  Reddit runs as compliant intent-monitoring + alerts — we surface high-intent threads and notify your team; we don&apos;t spam-post.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#B45309]" />
                  Outbound voice strictly targets opted-in customers and missed-call inquiries, fully TRAI compliant.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 5 — FAQ + final CTA */}
      <section className="bg-white py-16 lg:py-24">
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
                Book a free live demo and watch your industry-trained AI team
                answer a real enquiry — in under 30 minutes.
              </p>
              <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    openDemo({
                      industryId: industry.id,
                      agentName:
                        mode === "voice"
                          ? industry.voice.name
                          : industry.omni.find((a) => a.tier === "flagship")?.name ??
                            industry.omni[0].name,
                      mode,
                    })
                  }
                  className="btn-primary !bg-white !text-brand hover:!bg-brand-wash"
                >
                  Book Live AI Demo
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DemoModal
        open={demo.open}
        onClose={() => setDemo((d) => ({ ...d, open: false }))}
        selection={demo.selection}
      />
    </>
  );
}

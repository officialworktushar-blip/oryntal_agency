"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  LazyMotion,
  domAnimation,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import type { CaseStudy } from "@/lib/content/caseStudies";

function FlowDiagram({ steps }: { steps: CaseStudy["flow"] }) {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (reduce || !inView || paused) return;

    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActive((prev) => (prev + 1) % steps.length);
    }, 2400);

    return () => clearInterval(id);
  }, [reduce, inView, paused, steps.length]);

  return (
    <div
      ref={ref}
      className="mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ol
        aria-label="How the solution works"
        className="hidden md:flex md:items-stretch"
      >
        {steps.map((step, index) => {
          const isActive = index === active;

          return (
            <li
              key={step.id}
              className="flex min-w-0 flex-1 items-stretch"
            >
              {index > 0 && (
                <div
                  aria-hidden
                  className="relative flex w-4 shrink-0 items-center self-center lg:w-6"
                >
                  <div className="h-0.5 w-full bg-white/20" />
                  {isActive && !reduce && (
                    <motion.span
                      key={`pulse-${step.id}-${active}`}
                      className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#CFC4FF] shadow-[0_0_10px_rgba(207,196,255,0.9)]"
                      initial={{ left: "0%", opacity: 0 }}
                      animate={{ left: "100%", opacity: [0, 1, 0] }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                aria-current={isActive ? "step" : undefined}
                className={`min-w-0 flex-1 rounded-2xl border p-4 text-left backdrop-blur transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A0F45] ${
                  isActive
                    ? "scale-[1.03] border-[#9B8CFF] bg-white/[0.12] shadow-[0_0_30px_rgba(123,92,255,.45)]"
                    : "border-white/15 bg-white/[0.08]"
                }`}
              >
                <span
                  aria-hidden
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(155,149,255,0.2)] text-[12px] font-semibold text-white"
                >
                  {index + 1}
                </span>
                <span className="mt-3 block text-[15px] font-semibold leading-snug text-white">
                  {step.label}
                </span>
                <span className="mt-1 block text-[13px] leading-relaxed text-white/70">
                  {step.detail}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative md:hidden">
        <div
          aria-hidden
          className="absolute bottom-4 left-[15px] top-4 w-px bg-white/20"
        />
        <ol
          aria-label="How the solution works"
          className="space-y-4"
        >
          {steps.map((step, index) => {
            const isActive = index === active;

            return (
              <li key={step.id} className="relative pl-10">
                <span
                  aria-hidden
                  className={`absolute left-[10px] top-5 h-2.5 w-2.5 rounded-full border ${
                    isActive
                      ? "border-[#9B8CFF] bg-[#9B8CFF]"
                      : "border-white/40 bg-[#1A0F45]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`w-full rounded-2xl border p-4 text-left backdrop-blur transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A0F45] ${
                    isActive
                      ? "border-[#9B8CFF] bg-white/[0.12] shadow-[0_0_30px_rgba(123,92,255,.45)]"
                      : "border-white/15 bg-white/[0.08]"
                  }`}
                >
                  <span
                    aria-hidden
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(155,149,255,0.2)] text-[12px] font-semibold text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="mt-2 block text-[15px] font-semibold leading-snug text-white">
                    {step.label}
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-white/70">
                    {step.detail}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function CaseStudyShowcase({ study }: { study: CaseStudy }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0.4, y: 28, scale: 0.97 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative mx-auto max-w-5xl"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[44px] blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(103,61,230,0.55) 0%, rgba(106,63,224,0.18) 55%, transparent 75%)",
        }}
        animate={reduce ? undefined : { opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.figure
        className="relative overflow-hidden rounded-3xl border border-[#E3DBFF] bg-[#0B0720] shadow-[0_30px_80px_-30px_rgba(43,26,122,0.55)]"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.06] px-4 py-3">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]/80" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#FFD166]/80" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#4ADE80]/80" />
          <span className="ml-3 flex-1 truncate rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/60">
            oryntal.in / {study.slug}
          </span>
        </div>

        <div className="group relative aspect-[16/10] w-full overflow-hidden">
          <motion.div
            className="absolute inset-0"
            whileHover={reduce ? undefined : { scale: 1.03 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Image
              src={study.image.src}
              alt={study.image.alt}
              fill
              priority
              sizes="(min-width:1024px) 1024px, 100vw"
              className="object-cover object-top"
            />
          </motion.div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0720]/50 via-transparent to-transparent"
          />
          {!reduce && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
              initial={{ x: "-150%" }}
              animate={{ x: "450%" }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 3.5,
                ease: "easeInOut",
              }}
            />
          )}
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-3 bg-[#0B0720] px-5 py-4 text-white">
          <span className="text-sm text-white/75">{study.image.alt}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
            {study.category}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

function RevealSection({
  children,
  className,
  delay = 0,
  id,
  labelledBy,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  labelledBy?: string;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      initial={reduce ? false : { opacity: 0.6, y: 12 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function RelatedCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      aria-label={`${study.title}, ${study.category}, ${study.dateLabel}`}
      className="group flex h-full flex-col rounded-2xl border border-[#e6e3f2] bg-white p-6 shadow-sm outline-none transition-all duration-300 hover:-translate-y-1 hover:border-[#673DE6]/50 focus-visible:ring-2 focus-visible:ring-[#673DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#673DE6]">
          {study.category}
        </p>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-[#6b6b76]">
          <Calendar className="size-3.5" aria-hidden />
          {study.dateLabel}
        </span>
      </div>
      <h3 className="mt-3 text-xl font-semibold leading-snug text-[#0d0d0f]">
        {study.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[#4b4b55]">
        {study.subtitle}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {study.scope.slice(0, 3).map((chip) => (
          <li
            key={chip}
            className="rounded-full bg-[#f4f1ff] px-3 py-1 text-[12px] text-[#4b3aa0]"
          >
            {chip}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-[#673DE6]">
        Read more
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  );
}

export default function CaseStudyDetail({
  study,
  related,
}: {
  study: CaseStudy;
  related: CaseStudy[];
}) {
  return (
    <LazyMotion features={domAnimation}>
      <article className="bg-white text-[#1D1E20]">
        <header
          aria-labelledby="case-study-title"
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg,#0B0720 0%,#1A0F45 60%,#2B1A7A 100%)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(103,61,230,0.45) 0%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-[calc(var(--header-h,72px)+32px)] sm:px-6 md:pb-24 lg:px-8">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0720]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              All case studies
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/20 bg-white/[0.12] px-3 py-1 text-[12px] uppercase tracking-[0.14em] text-white">
                {study.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-white/70">
                <Calendar className="size-4" aria-hidden />
                {study.dateLabel}
              </span>
            </div>

            <h1
              id="case-study-title"
              className="mt-5 max-w-4xl text-balance text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-white md:text-5xl lg:text-[56px]"
            >
              {study.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg text-white/80 md:text-xl">
              {study.subtitle}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {study.scope.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] text-white/90"
                >
                  {chip}
                </li>
              ))}
            </ul>

            <FlowDiagram steps={study.flow} />
          </div>
        </header>

        <RevealSection
          ariaLabel="Project preview"
          className="relative bg-white px-4 pb-2 pt-12 sm:px-6 md:pt-16 lg:px-8"
        >
          <CaseStudyShowcase study={study} />
        </RevealSection>

        <RevealSection
          ariaLabel="Summary"
          className="bg-[#F6F3FF] px-4 py-12 sm:px-6 md:py-16 lg:px-8"
        >
          <p className="mx-auto max-w-3xl text-center text-xl leading-relaxed text-[#1D1E20] md:text-2xl">
            {study.summary}
          </p>
        </RevealSection>

        <div className="bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {study.sections.map((section, index) => {
              const number = String(index + 1).padStart(2, "0");

              return (
                <RevealSection
                  key={section.heading}
                  id={`section-${index + 1}`}
                  labelledBy={`section-${index + 1}-heading`}
                  delay={index * 0.04}
                  className={`grid gap-8 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14 md:py-14 ${
                    index === 0 ? "" : "border-t border-[#E3E4E8]"
                  }`}
                >
                  <div className="md:sticky md:top-[100px] md:self-start">
                    <p className="text-sm tracking-[0.18em] text-[#673DE6]">
                      {number}
                    </p>
                    <h2
                      id={`section-${index + 1}-heading`}
                      className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#1D1E20] md:text-3xl"
                    >
                      {section.heading}
                    </h2>
                  </div>
                  <div>
                    <p className="text-[17px] leading-relaxed text-[#1D1E20]/80">
                      {section.body}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {section.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-[16px] text-[#1D1E20]/85"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-[18px] shrink-0 text-[#673DE6]"
                            aria-hidden
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>

        <RevealSection
          labelledBy="covers-heading"
          className="bg-white px-4 py-4 sm:px-6 md:py-8 lg:px-8"
        >
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#F1EEFF] p-8">
            <h2
              id="covers-heading"
              className="text-xl font-medium text-[#1D1E20] md:text-2xl"
            >
              What this covers
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {study.scope.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-[#E2DBFF] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#4A2FB8]"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[#1D1E20]/70">
              Specific integrations, features and timelines depend on the agreed
              scope. Third-party services may carry separate provider fees.
            </p>
          </div>
        </RevealSection>

        <RevealSection
          labelledBy="cta-heading"
          className="bg-white px-4 pb-16 pt-4 sm:px-6 md:pb-24 lg:px-8"
        >
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-[#673DE6] to-[#4A2FB8] p-8 text-white md:p-12">
            <h2
              id="cta-heading"
              className="text-3xl font-medium tracking-[-0.02em] md:text-4xl"
            >
              Planning something similar?
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Tell us how your business runs and we&apos;ll scope it with you.
            </p>
            <div className="mt-8">
              <Link
                href={study.cta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-9 py-4 text-lg font-medium text-[#1D1E20] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A2FB8]"
              >
                {study.cta.label}
                <ArrowRight className="size-5" aria-hidden />
              </Link>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-white/85">
              <ShieldCheck className="size-4" aria-hidden />
              Scoped and priced in a proposal before we start
            </p>
          </div>
        </RevealSection>

        <RevealSection
          labelledBy="related-heading"
          className="bg-white px-4 pb-20 pt-2 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="related-heading"
              className="text-2xl font-medium tracking-[-0.02em] text-[#1D1E20] md:text-3xl"
            >
              More case studies
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <RelatedCard key={item.slug} study={item} />
              ))}
            </div>
          </div>
        </RevealSection>
      </article>
    </LazyMotion>
  );
}

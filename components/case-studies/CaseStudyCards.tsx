"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  LazyMotion,
  domAnimation,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import {
  sortedCaseStudies,
  type CaseFlowStep,
  type CaseStudy,
} from "@/lib/content/caseStudies";

const FEATURED_BACKGROUND =
  "linear-gradient(160deg,#241A5C 0%,#3A24A0 55%,#5B3FD8 100%)";
const FEATURED_GLOW =
  "radial-gradient(60% 50% at 100% 100%, rgba(155,140,255,.45), transparent 70%)";

function FlowPreview({
  steps,
  active,
}: {
  steps: CaseFlowStep[];
  active: boolean;
}) {
  const reduce = useReducedMotion() ?? false;
  const running = active && !reduce;

  return (
    <div className="relative mt-6 hidden w-full sm:flex">
      <div className="absolute left-[12.5%] right-[12.5%] top-[5px]">
        <div className="h-px w-full bg-white/25" />
        <motion.span
          aria-hidden
          className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CFC4FF] shadow-[0_0_10px_rgba(207,196,255,0.9)]"
          style={{ left: "0%" }}
          animate={running ? { left: ["0%", "100%"] } : { left: "0%" }}
          transition={
            running
              ? {
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 1.3,
                  ease: "easeInOut",
                }
              : { duration: 0 }
          }
        />
      </div>
      <ol className="relative flex w-full items-start">
        {steps.map((step) => (
          <li
            key={step.id}
            className="flex flex-1 flex-col items-center gap-2 px-1 text-center"
          >
            <span className="h-2.5 w-2.5 rounded-full border border-white/50 bg-[#2A1F6E]" />
            <span className="text-[11px] leading-tight text-white/75">
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FeaturedCaseCard({
  item,
  index,
}: {
  item: CaseStudy;
  index: number;
}) {
  const reduce = useReducedMotion() ?? false;
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      initial={reduce ? false : { opacity: 0.6, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={`/case-studies/${item.slug}`}
        aria-label={`${item.title}, ${item.category}, ${item.dateLabel}`}
        className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-3xl p-8 text-white outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#CFC4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-white md:p-10"
        style={{ background: FEATURED_BACKGROUND }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: FEATURED_GLOW }}
        />
        <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/15 bg-white/5">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width:1024px) 520px, 90vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur">
            Project preview
          </span>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white">
            INDUSTRY PROJECT
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-white/75">
            <Calendar className="size-3.5" aria-hidden />
            {item.dateLabel}
          </span>
        </div>
        <p className="relative mt-5 text-sm text-[#CFC4FF]">{item.category}</p>
        <h3 className="relative mt-2 text-2xl font-medium leading-snug tracking-[-0.01em] md:text-[28px]">
          {item.title}
        </h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-white/80">
          {item.subtitle}
        </p>
        <ul className="relative mt-5 flex flex-wrap gap-2">
          {item.scope.slice(0, 4).map((chip) => (
            <li
              key={chip}
              className="rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/85"
            >
              {chip}
            </li>
          ))}
        </ul>
        <FlowPreview steps={item.flow.slice(0, 4)} active={inView} />
        <span className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-white">
          Read the full case study
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </Link>
    </motion.div>
  );
}

function CompactCaseCard({
  item,
  index,
}: {
  item: CaseStudy;
  index: number;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0.6, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={`/case-studies/${item.slug}`}
        aria-label={`${item.title}, ${item.category}, ${item.dateLabel}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6e3f2] bg-white shadow-sm outline-none transition-all duration-300 hover:-translate-y-1 hover:border-[#673DE6]/50 focus-visible:ring-2 focus-visible:ring-[#673DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4f1ff]">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width:768px) 400px, 90vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#673DE6]">
              {item.category}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-[#6b6b76]">
              <Calendar className="size-3.5" aria-hidden />
              {item.dateLabel}
            </span>
          </div>
          <h3 className="mt-3 text-xl font-semibold leading-snug text-[#0d0d0f]">
            {item.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#4b4b55]">
            {item.subtitle}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.scope.slice(0, 3).map((chip) => (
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
        </div>
      </Link>
    </motion.div>
  );
}

export default function CaseStudyCards() {
  const items = sortedCaseStudies();
  const featured = items.filter((item) => item.featured);
  const others = items.filter((item) => !item.featured);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: `/case-studies/${item.slug}`,
    })),
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {featured.map((item, index) => (
          <FeaturedCaseCard key={item.slug} item={item} index={index} />
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {others.map((item, index) => (
          <CompactCaseCard
            key={item.slug}
            item={item}
            index={index + featured.length}
          />
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </LazyMotion>
  );
}

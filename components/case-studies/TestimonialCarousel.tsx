"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export type TestimonialItem = {
  businessType: string;
  quote: string;
  name: string;
  initials: string;
  role: string;
  href: string;
};

const AVATAR_COLORS = ["#c9b8ff", "#a5e3dc", "#a9d8f5", "#fbd5b5"];

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function TestimonialCarousel({
  items,
  intervalMs = 7000,
}: {
  items: TestimonialItem[];
  intervalMs?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, items.length, intervalMs]);

  const count = items.length;

  return (
    <div
      className="mx-auto flex w-full max-w-[560px] flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full" style={{ minHeight: 320 }}>
        {items.map((item, index) => {
          // position relative to active: 0 = front, 1 = next (behind), etc.
          const offset = (index - active + count) % count;
          const isFront = offset === 0;
          const isBehind = offset === 1;
          const isFarBehind = offset === 2;
          const isHidden = offset > 2;

          let transform = "translateY(0px) scale(1)";
          let zIndex = 10;
          let opacity = 1;
          let filter = "none";

          if (isBehind) {
            transform = "translateY(-18px) scale(0.96)";
            zIndex = 8;
            opacity = 0.7;
            filter = "saturate(0.7)";
          } else if (isFarBehind) {
            transform = "translateY(-34px) scale(0.92)";
            zIndex = 6;
            opacity = 0.45;
            filter = "saturate(0.5)";
          } else if (isHidden) {
            // keep the rest tucked behind so they can rotate forward smoothly
            transform = "translateY(24px) scale(0.9)";
            zIndex = 1;
            opacity = 0;
          }

          return (
            <article
              key={index}
              aria-hidden={!isFront}
              className="rounded-[20px] bg-white p-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.28)]"
              style={{
                position: isFront ? "relative" : "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform,
                zIndex,
                opacity,
                filter,
                transition:
                  "transform 700ms cubic-bezier(0.22, 0.8, 0.2, 1), opacity 700ms ease, filter 700ms ease",
                pointerEvents: isFront ? "auto" : "none",
                willChange: "transform, opacity",
              }}
            >
              <span className="inline-flex rounded-full bg-[#f1edff] px-3.5 py-1 text-[13px] font-semibold text-[#5b3de0]">
                {item.businessType}
              </span>
              <p className="mt-4 text-[18px] font-light leading-[1.5] text-[#0d0d0f] md:text-[20px]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[14px] font-medium text-[#0d0d0f]"
                  style={{
                    background: AVATAR_COLORS[index % AVATAR_COLORS.length],
                  }}
                >
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[18px] font-bold text-[#0d0d0f]">
                    {item.name}
                  </p>
                  <p className="text-[14px] text-[#6b6b76]">{item.role}</p>
                </div>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="ml-auto inline-flex shrink-0 items-center gap-1 text-[15px] font-semibold text-[#5b3de0] underline-offset-4 transition-colors hover:text-[#3b2a9e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b3de0]/50"
                  >
                    Read the case study
                    <ArrowRightIcon className="size-4" />
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2" aria-label="Testimonial position">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show testimonial ${index + 1}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]"
            style={{
              width: index === active ? 28 : 10,
              background:
                index === active ? "#c4b5fd" : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>

      <p className="mt-8 text-center text-[16px] text-white/80">
        Want to be our next case study?{" "}
        <Link
          href="/services/custom-proposal"
          className="rounded-sm font-medium text-[#c4b5fd] underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b7bff]"
        >
          Request a proposal
        </Link>
      </p>
    </div>
  );
}

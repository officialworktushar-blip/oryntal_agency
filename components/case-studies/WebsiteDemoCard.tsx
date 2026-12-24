"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { WebsiteDemoSite } from "@/lib/content/websiteDemos";

export default function WebsiteDemoCard({
  site,
  height,
  priority = false,
}: {
  site: WebsiteDemoSite;
  height: number;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const heightStyle = { "--dw-h": `${height}px` } as CSSProperties;

  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${site.name} website in a new tab`}
      data-site={site.id}
      style={heightStyle}
      className="dw-card dw-site-card group relative block overflow-hidden rounded-[22px] bg-[#E9E6F2] focus-visible:-translate-y-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#673DE6]/60"
    >
      <div className="dw-rise absolute inset-0">
        {failed ? (
          <div
            aria-hidden
            className="absolute inset-0 flex flex-col items-center justify-center"
            style={{
              background:
                "linear-gradient(160deg,#EDE9FF 0%,#DAD3F5 100%)",
            }}
          >
            <div className="w-[68%] max-w-[220px] rounded-lg bg-white/70 p-3">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8AEE8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8AEE8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8AEE8]" />
              </div>
              <div className="mt-3 h-2 w-3/4 rounded-full bg-[#CFC6F0]" />
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#DAD3F5]" />
              <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-[#DAD3F5]" />
              <div className="mt-3 h-16 rounded-md bg-[#CFC6F0]" />
            </div>
            <span className="mt-5 rounded-full bg-white/80 px-3 py-1 text-[13px] font-semibold text-[#2F1C6A] backdrop-blur">
              {site.name}
            </span>
            <span className="mt-2 text-[11px] text-[#5B4E9A]">
              Preview coming soon
            </span>
          </div>
        ) : (
          <Image
            src={site.image}
            alt={`${site.name} homepage preview`}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
            {...(priority ? { priority: true } : { loading: "lazy" as const })}
            quality={70}
            onError={() => setFailed(true)}
          />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
          style={{
            background:
              "linear-gradient(to top, rgba(10,6,30,.65), transparent 55%)",
          }}
        />
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[12.5px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
          <span>{site.domain}</span>
          <ArrowUpRight size={14} aria-hidden />
        </div>
      </div>
    </a>
  );
}

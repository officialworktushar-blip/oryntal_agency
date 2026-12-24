import { type CSSProperties } from "react";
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
  const heightStyle = { "--dw-h": `${height}px` } as CSSProperties;

  return (
    <div
      style={heightStyle}
      data-site={site.id}
      className="dw-card group relative overflow-hidden rounded-[22px] bg-[#E9E6F2] focus-within:-translate-y-[6px]"
    >
      <div className="dw-rise relative h-full w-full">
        <iframe
          src={site.url}
          title={`${site.name} website preview`}
          loading={priority ? "eager" : "lazy"}
          className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
        />
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${site.name} website in a new tab`}
          className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#673DE6]/60"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
          style={{
            background:
              "linear-gradient(to top, rgba(10,6,30,.65), transparent 55%)",
          }}
        />
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[12.5px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
          <span>{site.domain}</span>
          <ArrowUpRight size={14} aria-hidden />
        </div>
      </div>
    </div>
  );
}

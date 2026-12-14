"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  m,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Sparkles, Truck } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiAirtable,
  SiGmail,
  SiGooglecalendar,
  SiGooglesheets,
  SiHubspot,
  SiN8N,
  SiRazorpay,
  SiStripe,
  SiWhatsapp,
} from "react-icons/si";
import { connections, type Connection } from "@/lib/content/connections";
import { industries, type Industry } from "@/lib/content/industries";
import { cn } from "@/lib/cn";

const siIcons: Record<string, IconType> = {
  SiGooglesheets,
  SiStripe,
  SiHubspot,
  SiN8N,
  SiWhatsapp,
  SiRazorpay,
  SiGmail,
  SiGooglecalendar,
  SiAirtable,
};

const CENTRE_INDEX = 5;

/* Desktop arc geometry (percentages of the stage). */
const X_SPREAD = 46;
const TOP_BASE = 6;
const TOP_DEPTH = 52;
/* Tuned slightly below 12.5% so neighbouring tiles never collide at the centre. */
const TILE_BASE = 9.4;

/* Compact arc for < md (only indices 2..8 are shown). */
const MOBILE_X_SPREAD = 44;
const MOBILE_TOP_BASE = 8;
const MOBILE_TOP_DEPTH = 46;
const MOBILE_TILE_BASE = 20;

/* Industry arc (outer dotted line). Positions are % of the full stage. */
const IND_T_MIN = -1.15;
const IND_T_MAX = 1.15;
const IND_T_SPAN = IND_T_MAX - IND_T_MIN;
const IND_X_SPREAD = 46;
const IND_TOP_BASE = 4;
const IND_TOP_DEPTH = 16;
const IND_FADE = 0.06;
const IND_LOOP_S = 105;
const IND_SAMPLE_N = 220;
const IND_DESKTOP_COUNT = 6;

function indPos(t: number): { x: number; top: number } {
  return {
    x: 50 + t * IND_X_SPREAD,
    top: IND_TOP_BASE + IND_TOP_DEPTH * Math.min(t * t, 1.3),
  };
}

function buildIndustryArcPath(): { d: string; table: number[]; total: number } {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= IND_SAMPLE_N; i += 1) {
    const t = IND_T_MIN + (IND_T_SPAN * i) / IND_SAMPLE_N;
    const p = indPos(t);
    pts.push({ x: p.x, y: p.y });
  }
  const table: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i += 1) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    total += Math.hypot(dx, dy);
    table.push(total);
  }
  const d = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(3)} ${p.y.toFixed(3)}`)
    .join(" ");
  return { d, table, total };
}

const IND_ARC = buildIndustryArcPath();

function tAtArcFraction(frac: number): number {
  const target = Math.min(Math.max(frac, 0), 1) * IND_ARC.total;
  let lo = 0;
  let hi = IND_ARC.table.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (IND_ARC.table[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  const i = Math.max(1, lo);
  const prev = IND_ARC.table[i - 1];
  const next = IND_ARC.table[i];
  const seg = next - prev || 1;
  const local = (target - prev) / seg;
  const tPrev = IND_T_MIN + (IND_T_SPAN * (i - 1)) / IND_SAMPLE_N;
  const tNext = IND_T_MIN + (IND_T_SPAN * i) / IND_SAMPLE_N;
  return tPrev + (tNext - tPrev) * local;
}

function TileIcon({ name, color }: { name: string; color: string }) {
  if (name === "Truck") {
    return (
      <Truck
        color={color}
        strokeWidth={1.75}
        aria-hidden
        className="h-[52%] w-[52%]"
      />
    );
  }
  if (name === "Sparkles") {
    return (
      <Sparkles
        color={color}
        strokeWidth={1.75}
        aria-hidden
        className="h-[52%] w-[52%]"
      />
    );
  }
  const Icon = siIcons[name];
  if (!Icon) return null;
  return <Icon color={color} aria-hidden className="h-[52%] w-[52%]" />;
}

type ArcTileProps = {
  item: Connection;
  index: number;
  revealed: boolean;
  stageVisible: boolean;
  pageVisible: boolean;
  reduced: boolean;
  parallax: MotionValue<number>;
};

type IndustryTileProps = {
  item: Industry;
  index: number;
  count: number;
  revealed: boolean;
  stageVisible: boolean;
  pageVisible: boolean;
  reduced: boolean;
  hoverFreeze: boolean;
  onHoverChange: (hovered: boolean) => void;
};

function IndustryTile({
  item,
  index,
  count,
  revealed,
  stageVisible,
  pageVisible,
  reduced,
  hoverFreeze,
  onHoverChange,
}: IndustryTileProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const phaseOffset = index / count;
  const lastRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  const setPose = useCallback((u: number) => {
    const t = tAtArcFraction(u);
    const p = indPos(t);
    const edge = Math.min(u, 1 - u);
    const fade =
      edge >= IND_FADE ? 1 : Math.max(0, Math.min(1, edge / IND_FADE));
    const scale = 0.72 + 0.28 * (1 - Math.min(Math.abs(t), 1.1) / 1.1);
    const wrap = wrapRef.current;
    if (wrap) {
      wrap.style.left = `${p.x}%`;
      wrap.style.top = `${p.top}px`;
      wrap.style.opacity = String(fade);
      wrap.style.zIndex = String(20 + Math.round((1 - Math.abs(t)) * 10));
    }
    const tile = tileRef.current;
    if (tile) {
      tile.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
    }
    const label = labelRef.current;
    if (label) label.style.opacity = fade < 0.35 ? "0" : "1";
  }, []);

  useEffect(() => {
    setPose(phaseOffset);
  }, [phaseOffset, setPose]);

  useAnimationFrame((time) => {
    if (lastRef.current === null) {
      lastRef.current = time;
      return;
    }
    const delta = Math.min((time - lastRef.current) / 1000, 0.05);
    lastRef.current = time;
    if (reduced || !stageVisible || !pageVisible || hoverFreeze) return;
    elapsedRef.current += delta;
    const u = (phaseOffset + elapsedRef.current / IND_LOOP_S) % 1;
    setPose(u);
  });

  const Icon = item.icon;
  return (
    <div
      ref={wrapRef}
      className="absolute will-change-transform"
      style={{ left: "50%", top: "0%", opacity: 0 }}
    >
      <div
        ref={tileRef}
        className="group flex flex-col items-center"
        style={{ transform: "translate(-50%, -50%)" }}
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
        onFocus={() => onHoverChange(true)}
        onBlur={() => onHoverChange(false)}
      >
        <m.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          transition={reduced ? { duration: 0.35, delay: index * 0.04 } : { duration: 0.45, delay: index * 0.04 }}
        >
          <button
            type="button"
            aria-label={item.name}
            className={cn(
              "flex size-11 items-center justify-center rounded-[14px] border border-white/10 bg-[linear-gradient(160deg,#2B2347_0%,#1B1433_100%)] text-white/85 md:size-12",
              "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_30px_rgba(5,2,20,0.45)]",
              "transition-[border-color,color,transform] duration-200 hover:-translate-y-1 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            )}
          >
            <Icon className="size-[18px] md:size-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </m.div>
        <span
          ref={labelRef}
          className="mt-1.5 whitespace-nowrap text-[10px] font-medium text-white/70 transition-opacity duration-200 md:mt-2 md:text-[11px]"
        >
          {item.name}
        </span>
      </div>
    </div>
  );
}

function ArcTile({
  item,
  index,
  revealed,
  stageVisible,
  pageVisible,
  reduced,
  parallax,
}: ArcTileProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const t = (index - CENTRE_INDEX) / CENTRE_INDEX;
  const x = 50 + t * X_SPREAD;
  const top = TOP_BASE + TOP_DEPTH * t * t;
  const width = item.size * TILE_BASE;

  const mobileT = (index - CENTRE_INDEX) / 3;
  const mobileX = 50 + mobileT * MOBILE_X_SPREAD;
  const mobileTop = MOBILE_TOP_BASE + MOBILE_TOP_DEPTH * mobileT * mobileT;
  const mobileWidth = item.size * MOBILE_TILE_BASE;

  const delay = Math.abs(t) * 0.12;
  const float =
    revealed && stageVisible && pageVisible && !reduced && !hovered && !focused;
  const shift = useTransform(parallax, (value) => value * Math.abs(t));

  const style = {
    "--x": `${x}%`,
    "--top": `${top}%`,
    "--w": `${width}%`,
    "--mx": `${mobileX}%`,
    "--mtop": `${mobileTop}%`,
    "--mw": `${mobileWidth}%`,
  } as CSSProperties;

  const hidden =
    index < CENTRE_INDEX - 3 || index > CENTRE_INDEX + 3
      ? "hidden md:block"
      : undefined;

  return (
    <li
      style={style}
      className={cn(
        "absolute -translate-x-1/2 left-[var(--x)] top-[var(--top)] w-[var(--w)]",
        "max-md:left-[var(--mx)] max-md:top-[var(--mtop)] max-md:w-[var(--mw)]",
        hidden,
      )}
    >
      <span className="sr-only">{item.name}</span>

      <m.div style={{ x: shift }} className="will-change-transform">
        <m.div
          initial={
            reduced ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.85 }
          }
          animate={
            revealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 48, scale: 0.85 }
          }
          transition={
            reduced
              ? { opacity: { duration: 0.4, delay }, duration: 0.4 }
              : {
                  opacity: { duration: 0.5, delay },
                  y: {
                    type: "spring",
                    stiffness: 220,
                    damping: 24,
                    delay,
                  },
                  scale: {
                    type: "spring",
                    stiffness: 220,
                    damping: 24,
                    delay,
                  },
                }
          }
        >
          <m.div
            initial={false}
            animate={float ? { y: [0, -4, 0] } : { y: 0 }}
            transition={
              float
                ? {
                    duration: 4 + (index % 3),
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                    delay: (index % 5) * 0.4,
                  }
                : { duration: 0.3, ease: "easeOut" }
            }
          >
            <div
              role="img"
              aria-label={item.name}
              tabIndex={0}
              onPointerEnter={() => setHovered(true)}
              onPointerLeave={() => setHovered(false)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className={cn(
                "group relative flex aspect-square w-full items-center justify-center rounded-[24%]",
                "border border-white/10 bg-[linear-gradient(160deg,#2B2347_0%,#1B1433_100%)]",
                "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(5,2,20,0.55)]",
                "outline-none transition-[transform,border-color] duration-300 ease-out",
                "hover:border-white/25 focus-visible:border-white/25",
                "focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#110B2B]",
                "motion-safe:hover:scale-110 motion-safe:hover:-translate-y-1.5",
                "motion-safe:focus-visible:scale-110 motion-safe:focus-visible:-translate-y-1.5",
              )}
            >
              <TileIcon name={item.icon} color={item.brand} />

              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden -translate-x-1/2 sm:block sm:whitespace-nowrap",
                  "rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white backdrop-blur",
                  "opacity-0 transition-opacity duration-200",
                  "group-hover:opacity-100 group-focus-within:opacity-100",
                )}
              >
                {item.name}
              </span>
            </div>
          </m.div>
        </m.div>
      </m.div>
    </li>
  );
}

export default function IntegrationsArc() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  const revealed = useInView(stageRef, { amount: 0.35, once: true });
  const stageVisible = useInView(stageRef, { amount: 0.05 });
  const [pageVisible, setPageVisible] = useState(true);
  const [canParallax, setCanParallax] = useState(false);
  const [hoverFreeze, setHoverFreeze] = useState(false);
  const hoverCountRef = useRef(0);

  const rawParallax = useMotionValue(0);
  const parallax = useSpring(rawParallax, {
    stiffness: 120,
    damping: 20,
    mass: 0.4,
  });

  const handleIndustryHover = (hovered: boolean) => {
    hoverCountRef.current = Math.max(0, hoverCountRef.current + (hovered ? 1 : -1));
    setHoverFreeze(hoverCountRef.current > 0);
  };

  useEffect(() => {
    const onVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () =>
      document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanParallax(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canParallax || reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normalized = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    rawParallax.set(-normalized * 6);
  };

  const desktopIndustry = industries.slice(0, IND_DESKTOP_COUNT);
  const mobileIndustry = industries.slice(0, 4);

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => rawParallax.set(0)}
      className="relative mx-auto aspect-[1/0.95] w-full max-w-[1240px] overflow-hidden md:aspect-[1240/470]"
    >
      {/* Outer industry arc: dotted track + moving tiles */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d={IND_ARC.d}
            fill="none"
            stroke="rgba(255,255,255,0.26)"
            strokeWidth="0.32"
            strokeDasharray="1.2 1.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-[#110B2B] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-[#110B2B] to-transparent" />
        <div className="pointer-events-auto absolute inset-0 hidden md:block">
          {desktopIndustry.map((item, index) => (
            <IndustryTile
              key={item.id}
              item={item}
              index={index}
              count={desktopIndustry.length}
              revealed={revealed}
              stageVisible={stageVisible}
              pageVisible={pageVisible}
              reduced={reduced}
              hoverFreeze={hoverFreeze}
              onHoverChange={handleIndustryHover}
            />
          ))}
        </div>
        <div className="pointer-events-auto absolute inset-0 md:hidden">
          {mobileIndustry.map((item, index) => (
            <IndustryTile
              key={item.id}
              item={item}
              index={index}
              count={mobileIndustry.length}
              revealed={revealed}
              stageVisible={stageVisible}
              pageVisible={pageVisible}
              reduced={reduced}
              hoverFreeze={hoverFreeze}
              onHoverChange={handleIndustryHover}
            />
          ))}
        </div>
      </div>

      {/* Inner arc: the tools */}
      <div className="absolute inset-x-0 bottom-0 z-10 aspect-[1240/330]">
        {/* Curved purple glow behind the arc */}
        <m.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pointer-events-none absolute left-[-6%] top-[18%] z-0 w-[112%]"
        >
          <div className="relative aspect-[2.4/1] w-full">
            <div
              className="absolute inset-0 rounded-[50%]"
              style={{
                background:
                  "radial-gradient(60% 100% at 50% 0%, rgba(139,108,255,0.55) 0%, rgba(139,108,255,0) 70%)",
                filter: "blur(18px)",
              }}
            />
            <svg
              viewBox="0 0 1200 500"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient
                  id="integrations-arc"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0" stopColor="#8B6CFF" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#8B6CFF" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#8B6CFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 250 A 600 250 0 0 1 1200 250"
                stroke="url(#integrations-arc)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </m.div>

        <ul
          role="list"
          aria-label="Tools ORYNTAL connects"
          className="absolute inset-0 z-10"
        >
          {connections.map((item, index) => (
            <ArcTile
              key={item.id}
              item={item}
              index={index}
              revealed={revealed}
              stageVisible={stageVisible}
              pageVisible={pageVisible}
              reduced={reduced}
              parallax={parallax}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

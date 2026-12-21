"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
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

const T_MIN = -1.15;
const T_MAX = 1.15;
const LOOP_SECONDS = 80;

type ArcTable = {
  table: number[];
  total: number;
  tMin: number;
  tMax: number;
  samples: number;
  xSpread: number;
  topBase: number;
  topDepth: number;
};

function buildArcTable(
  xSpread: number,
  topBase: number,
  topDepth: number,
  samples: number,
): ArcTable {
  const tMin = T_MIN;
  const tMax = T_MAX;
  const table: number[] = [0];
  let total = 0;
  let prevX = 50 + tMin * xSpread;
  let prevY = topBase + topDepth * tMin * tMin;
  for (let i = 1; i <= samples; i += 1) {
    const t = tMin + ((tMax - tMin) * i) / samples;
    const x = 50 + t * xSpread;
    const y = topBase + topDepth * t * t;
    total += Math.hypot(x - prevX, y - prevY);
    table.push(total);
    prevX = x;
    prevY = y;
  }
  return { table, total, tMin, tMax, samples, xSpread, topBase, topDepth };
}

function tAtFraction(frac: number, arc: ArcTable): number {
  const clamped = Math.min(Math.max(frac, 0), 1);
  const target = clamped * arc.total;
  let lo = 0;
  let hi = arc.table.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arc.table[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  const i = Math.max(1, lo);
  const prev = arc.table[i - 1];
  const next = arc.table[i];
  const seg = next - prev || 1;
  const local = (target - prev) / seg;
  const tPrev = arc.tMin + ((arc.tMax - arc.tMin) * (i - 1)) / arc.samples;
  const tNext = arc.tMin + ((arc.tMax - arc.tMin) * i) / arc.samples;
  return tPrev + (tNext - tPrev) * local;
}

const DESKTOP_ARC = buildArcTable(46, 6, 52, 200);
const MOBILE_ARC = buildArcTable(44, 8, 46, 200);
const DESKTOP_COUNT = 11;
const MOBILE_START = 2;
const MOBILE_END = 8;
const MOBILE_COUNT = 7;

function isMobileTile(index: number): boolean {
  return index >= MOBILE_START && index <= MOBILE_END;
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

type ToolTileProps = {
  item: Connection;
  index: number;
  revealed: boolean;
  stageVisible: boolean;
  pageVisible: boolean;
  reduced: boolean;
  onHoverChange: (hovered: boolean) => void;
  setTileRef: (index: number, el: HTMLLIElement | null) => void;
};

function ToolTile({
  item,
  index,
  revealed,
  stageVisible,
  pageVisible,
  reduced,
  onHoverChange,
  setTileRef,
}: ToolTileProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const hidden = !isMobileTile(index) ? "hidden md:block" : undefined;
  const float = revealed && stageVisible && pageVisible && !reduced && !hovered && !focused;

  const handlePointerEnter = () => {
    setHovered(true);
    onHoverChange(true);
  };
  const handlePointerLeave = () => {
    setHovered(false);
    onHoverChange(false);
  };
  const handleFocus = () => {
    setFocused(true);
    onHoverChange(true);
  };
  const handleBlur = () => {
    setFocused(false);
    onHoverChange(false);
  };

  return (
    <li
      ref={(el) => setTileRef(index, el)}
      className={cn(
        "absolute -translate-x-1/2 will-change-transform",
        hidden,
      )}
      style={{ left: "50%", top: "50%", width: "10%", opacity: 0, zIndex: 10 }}
    >
      <span className="sr-only">{item.name}</span>
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
        animate={
          revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
        }
        transition={
          reduced
            ? { duration: 0.4, delay: index * 0.03 }
            : { duration: 0.45, delay: index * 0.03, ease: "easeOut" }
        }
      >
        <motion.div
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
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onFocus={handleFocus}
            onBlur={handleBlur}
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
        </motion.div>
      </motion.div>
    </li>
  );
}

export default function IntegrationsArc() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = useReducedMotion() ?? false;

  const revealed = useInView(stageRef, { amount: 0.35, once: true });
  const stageVisible = useInView(stageRef, { amount: 0.05 });
  const [pageVisible, setPageVisible] = useState(true);

  const pageVisibleRef = useRef(true);
  const stageVisibleRef = useRef(false);
  const hoverCountRef = useRef(0);
  const hoverFreezeRef = useRef(false);
  const elapsedRef = useRef(0);
  const lastRef = useRef<number | null>(null);
  const frameAccRef = useRef(0);

  const rawParallax = useMotionValue(0);
  const parallax = useSpring(rawParallax, {
    stiffness: 120,
    damping: 20,
    mass: 0.4,
  });

  const [canParallax, setCanParallax] = useState(false);

  useEffect(() => {
    stageVisibleRef.current = stageVisible;
  }, [stageVisible]);

  useEffect(() => {
    pageVisibleRef.current = pageVisible;
  }, [pageVisible]);

  useEffect(() => {
    const onVisibility = () => {
      const visible = document.visibilityState === "visible";
      setPageVisible(visible);
      pageVisibleRef.current = visible;
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanParallax(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const handleTileHover = useCallback((hovered: boolean) => {
    hoverCountRef.current = Math.max(0, hoverCountRef.current + (hovered ? 1 : -1));
    hoverFreezeRef.current = hoverCountRef.current > 0;
  }, []);

  const setTileRef = useCallback((index: number, el: HTMLLIElement | null) => {
    tileRefs.current[index] = el;
  }, []);

  const applyPositions = useCallback((elapsed: number, isReduced: boolean, mobile: boolean) => {
    const count = mobile ? MOBILE_COUNT : DESKTOP_COUNT;
    const arc = mobile ? MOBILE_ARC : DESKTOP_ARC;
    const xSpread = mobile ? 44 : 46;
    const topBase = mobile ? 8 : 6;
    const topDepth = mobile ? 46 : 52;
    const basePct = mobile ? 20 : 12.5;

    for (let index = 0; index < connections.length; index += 1) {
      const el = tileRefs.current[index];
      if (!el) continue;
      const mobileTile = isMobileTile(index);
      if (mobile && !mobileTile) continue;

      const localIndex = mobile ? index - MOBILE_START : index;
      const n = count;
      const u = isReduced
        ? (localIndex + 0.5) / n
        : (((localIndex / n + elapsed / LOOP_SECONDS) % 1) + 1) % 1;
      const t = tAtFraction(u, arc);
      const x = 50 + t * xSpread;
      const top = topBase + topDepth * t * t;
      const absT = Math.abs(t);
      const scale = 1 - 0.6 * absT;
      const width = scale * basePct;
      const opacity = absT <= 1 ? 1 : Math.max(0, 1 - (absT - 1) / 0.15);
      const z = 10 + Math.round((1 - Math.min(absT, 1.15)) * 20);

      el.style.left = `${x}%`;
      el.style.top = `${top}%`;
      el.style.width = `${width}%`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(z);
    }
  }, []);

  useEffect(() => {
    const apply = () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      applyPositions(elapsedRef.current, reduced, mobile);
    };
    apply();
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => apply();
    mq.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [reduced, applyPositions]);

  useAnimationFrame((time) => {
    if (lastRef.current === null) {
      lastRef.current = time;
      return;
    }
    const delta = Math.min((time - lastRef.current) / 1000, 0.05);
    lastRef.current = time;

    if (reduced) return;

    const frozen = hoverFreezeRef.current;
    const running = stageVisibleRef.current && pageVisibleRef.current && !frozen;

    if (running) {
      elapsedRef.current += delta;
    }

    frameAccRef.current += delta;
    if (frameAccRef.current < 1 / 45) return;
    frameAccRef.current = 0;

    if (!stageVisibleRef.current && !pageVisibleRef.current) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    applyPositions(elapsedRef.current, false, mobile);
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canParallax || reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normalized = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    rawParallax.set(-normalized * 6);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => rawParallax.set(0)}
      className="relative mx-auto aspect-[1/0.62] w-full max-w-[1240px] overflow-hidden md:aspect-[1240/330]"
    >
      {/* Curved purple glow behind the arc */}
      <motion.div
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
      </motion.div>

      <motion.div style={{ x: parallax }} className="absolute inset-0 z-10">
        <ul
          role="list"
          aria-label="Tools ORYNTAL connects"
          className="absolute inset-0"
        >
          {connections.map((item, index) => (
            <ToolTile
              key={item.id}
              item={item}
              index={index}
              revealed={revealed}
              stageVisible={stageVisible}
              pageVisible={pageVisible}
              reduced={reduced}
              onHoverChange={handleTileHover}
              setTileRef={setTileRef}
            />
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

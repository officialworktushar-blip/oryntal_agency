"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import BrandLogo from "./IntroSplash";

type Phase = "boot" | "below" | "cover" | "exit" | "hidden";

const ENTER_MS = 450;
const HOLD_MS = 420;
const EXIT_MS = 500;
const BOOT_LOGO_MS = 520;
const BOOT_HOLD_MS = 600;
const COVER_DELAY_MS = 20;
const PUSH_DELAY_MS = ENTER_MS + 180;
const ROUTE_POLL_MS = 80;
const FALLBACK_MS = 4000;

function motionMs(ms: number) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return ms;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms;
}

export default function BrandCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("boot");
  const [runId, setRunId] = useState(0);
  const timersRef = useRef<number[]>([]);
  const navigatingRef = useRef(false);
  const ownNavigationRef = useRef(false);
  const lastPathnameRef = useRef(pathname);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((callback: () => void, delay: number) => {
    const timer = window.setTimeout(callback, delay);
    timersRef.current.push(timer);
  }, []);

  const setPhaseSafe = useCallback((next: Phase) => {
    setPhase(next);
  }, []);

  const startCurtain = useCallback(() => {
    clearTimers();
    navigatingRef.current = true;
    setRunId((value) => value + 1);
    setPhaseSafe("below");
    schedule(() => setPhaseSafe("cover"), motionMs(COVER_DELAY_MS));
  }, [clearTimers, schedule, setPhaseSafe]);

  const finishCurtain = useCallback(() => {
    clearTimers();
    setPhaseSafe("exit");
    schedule(() => {
      setPhaseSafe("hidden");
      navigatingRef.current = false;
      ownNavigationRef.current = false;
    }, motionMs(EXIT_MS));
  }, [clearTimers, schedule, setPhaseSafe]);

  const startNavigation = useCallback(
    (href: string) => {
      if (navigatingRef.current) return;

      const originUrl = `${window.location.pathname}${window.location.search}`;
      const targetUrl = href.replace(/#.*$/, "");

      ownNavigationRef.current = true;
      startCurtain();

      schedule(() => router.push(href), motionMs(PUSH_DELAY_MS));

      const waitForRoute = () => {
        if (!navigatingRef.current) return;
        const currentUrl = `${window.location.pathname}${window.location.search}`;
        if (currentUrl === targetUrl || currentUrl !== originUrl) {
          schedule(() => finishCurtain(), motionMs(HOLD_MS));
          return;
        }
        schedule(waitForRoute, ROUTE_POLL_MS);
      };

      schedule(waitForRoute, motionMs(PUSH_DELAY_MS + ROUTE_POLL_MS));
      schedule(() => {
        if (navigatingRef.current) finishCurtain();
      }, FALLBACK_MS);
    },
    [finishCurtain, router, schedule, startCurtain],
  );

  useEffect(() => {
    clearTimers();
    setPhaseSafe("boot");
    setRunId((value) => value + 1);

    schedule(() => setPhaseSafe("exit"), motionMs(BOOT_LOGO_MS + BOOT_HOLD_MS));
    schedule(
      () => setPhaseSafe("hidden"),
      motionMs(BOOT_LOGO_MS + BOOT_HOLD_MS + EXIT_MS),
    );

    return clearTimers;
  }, [clearTimers, schedule, setPhaseSafe]);

  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;
    if (ownNavigationRef.current) return;

    startCurtain();
    schedule(() => finishCurtain(), motionMs(ENTER_MS + HOLD_MS));
  }, [pathname, finishCurtain, schedule, startCurtain]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      if (/^(mailto:|tel:|javascript:|data:)/i.test(href)) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      event.preventDefault();
      startNavigation(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [startNavigation]);

  return (
    <div className="brand-curtain" data-phase={phase} aria-hidden="true">
      <BrandLogo key={runId} />
    </div>
  );
}

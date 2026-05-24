import { useEffect, useRef } from "react";
import {
  getOrCreateSession,
  trackEvent,
  trackScrollDepth,
  trackTimeOnPage,
  trackExitWithoutConversion,
  getSessionId,
} from "@/lib/analytics";

export function useTracking(variant?: "A" | "B" | "C", disabled = false) {
  const initialized = useRef(false);

  useEffect(() => {
    if (disabled || initialized.current) return;
    initialized.current = true;

    getOrCreateSession(variant).then(() => {
      trackEvent(
        "pageview",
        "pageview",
        {
          url: window.location.pathname,
          ...(variant ? { ab_variant: variant } : {}),
        },
        {
          dedupKey: `${getSessionId()}_pageview`,
        },
      );
    });

    let maxScroll = 0;
    const firedScrollMilestones = new Set<number>();
    const milestones = [25, 50, 75, 100];
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const percent = Math.round((scrollTop / docHeight) * 100);
      if (percent > maxScroll) {
        maxScroll = percent;
        milestones.forEach(m => {
          if (percent >= m && !firedScrollMilestones.has(m)) {
            firedScrollMilestones.add(m);
            trackScrollDepth(m);
          }
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const startTime = Date.now();
    const timeMilestonesArr = [10, 30, 60];
    const firedTimeMilestones = new Set<number>();
    const timeInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      timeMilestonesArr.forEach(m => {
        if (elapsed >= m && !firedTimeMilestones.has(m)) {
          firedTimeMilestones.add(m);
          trackTimeOnPage(m);
        }
      });
    }, 2000);

    const onBeforeUnload = () => {
      trackExitWithoutConversion();
    };
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(timeInterval);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [disabled, variant]);
}

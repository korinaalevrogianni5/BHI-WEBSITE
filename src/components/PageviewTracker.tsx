import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Privacy-friendly pageview tracker:
 * - No cookies, no IP, no user agent, no personal data
 * - Just logs the path + (best-effort) referrer once per route change
 */
export function PageviewTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (lastTracked.current === pathname) return;
    lastTracked.current = pathname;

    // Don't track localhost / preview-only paths if you don't want noise.
    const referrer =
      document.referrer && !document.referrer.includes(window.location.host)
        ? document.referrer.slice(0, 512)
        : null;

    supabase
      .from("pageviews")
      .insert({ path: pathname.slice(0, 512), referrer })
      .then(() => {
        // silent
      });
  }, [pathname]);

  return null;
}

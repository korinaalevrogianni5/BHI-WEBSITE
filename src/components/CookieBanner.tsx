import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

const STORAGE_KEY = "bhi:cookie-notice-dismissed:v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setVisible(true), 600);
        return () => clearTimeout(t);
      }
    } catch {
      // ignore (private mode, etc.)
    }
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6 animate-in slide-in-from-bottom-4">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white/95 backdrop-blur-xl shadow-2xl border border-foreground/10 p-4 sm:p-5 flex items-start gap-4">
        <p className="text-sm text-foreground/75 leading-relaxed flex-1">
          We use a minimal, privacy-friendly pageview count to understand which pages
          people find useful. No cookies, no third-party trackers, no personal data.{" "}
          <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">
            Read more
          </Link>
          .
        </p>
        <button
          onClick={dismiss}
          className="bhi-btn px-4 py-2 text-sm shrink-0"
          aria-label="Got it"
        >
          Got it
        </button>
        <button
          onClick={dismiss}
          className="sm:hidden text-foreground/40 hover:text-foreground shrink-0"
          aria-label="Dismiss"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

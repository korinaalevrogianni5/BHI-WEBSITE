import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Check, Loader2 } from "lucide-react";

export function WaitlistForm({ source = "footer" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setError(null);
    const { error: insertError } = await supabase
      .from("waitlist_emails")
      .insert({ email: email.trim(), source });
    if (insertError) {
      // Treat duplicate as success — they're already on the list.
      if (insertError.code === "23505") {
        setStatus("done");
        return;
      }
      setError("Something went wrong. Please try again.");
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  };

  if (status === "done") {
    return (
      <div className="inline-flex items-center gap-2 text-sm text-foreground/75">
        <Check className="w-4 h-4 text-emerald-600" />
        You're on the list. We'll be in touch.
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 rounded-full bg-white border border-foreground/15 px-5 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:border-foreground/40 transition"
          disabled={status === "loading"}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bhi-btn px-6 py-3 text-sm justify-center disabled:opacity-60"
        >
          {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : "Notify me"}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-600 text-center">{error}</p>}
    </form>
  );
}

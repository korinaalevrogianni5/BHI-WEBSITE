import { useEffect, useState } from "react";

const LINE_1 = "Your face tells a story.";
const LINE_2 = "We help you read it.";

export function IntroSplash() {
  const [show, setShow] = useState(false);
  const [typed1, setTyped1] = useState("");
  const [typed2, setTyped2] = useState("");
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem("bhi_intro_seen") === "1") return;
      sessionStorage.setItem("bhi_intro_seen", "1");
    } catch {}
    setShow(true);

    const timers: ReturnType<typeof setTimeout>[] = [];
    const speed = 55;
    const startDelay = 400;

    for (let i = 1; i <= LINE_1.length; i++) {
      timers.push(setTimeout(() => setTyped1(LINE_1.slice(0, i)), startDelay + i * speed));
    }
    const afterLine1 = startDelay + LINE_1.length * speed + 500;
    for (let i = 1; i <= LINE_2.length; i++) {
      timers.push(setTimeout(() => setTyped2(LINE_2.slice(0, i)), afterLine1 + i * speed));
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  if (!show) return null;

  const ready = typed2.length === LINE_2.length;
  const skip = () => {
    if (!ready) return;
    setFading(true);
    setTimeout(() => setShow(false), 900);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-6 transition-opacity duration-[900ms] ${
        fading ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background: "linear-gradient(135deg, #f6f4ff 0%, #eef1ff 50%, #f8f0ff 100%)",
      }}
    >
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-[#c9b8ff] to-[#9d8cff] opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-[#a8b8ff] to-[#7c8eff] opacity-25 blur-3xl pointer-events-none" />

      <div className="relative text-center max-w-4xl">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]">
          <span className="block text-foreground">
            {typed1}
            {typed1.length < LINE_1.length && <span className="inline-block w-[3px] h-[0.9em] align-middle bg-foreground/70 ml-1 animate-pulse" />}
          </span>
          <span className="block mt-3 bhi-grad-text">
            {typed2}
            {typed1.length === LINE_1.length && typed2.length < LINE_2.length && (
              <span className="inline-block w-[3px] h-[0.9em] align-middle bg-[#5b4bff]/70 ml-1 animate-pulse" />
            )}
          </span>
        </h1>
        <button
          onClick={skip}
          disabled={!ready}
          className={`mt-10 text-xs uppercase tracking-[0.3em] text-foreground/50 hover:text-foreground transition-all duration-500 ${
            ready ? "opacity-100 cursor-pointer" : "opacity-0 pointer-events-none"
          }`}
        >
          Tap to enter
        </button>
      </div>
    </div>
  );
}

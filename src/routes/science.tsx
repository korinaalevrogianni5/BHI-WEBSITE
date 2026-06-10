import { createFileRoute } from "@tanstack/react-router";
import { FileText, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/science")({
  head: () => ({
    meta: [
      { title: "The Science of BHI · Peer-reviewed & Patent-pending" },
      { name: "description", content: "BHI is documented in Cureus. Indexed on PubMed. Protected by a pending patent on the underlying scanning system." },
      { property: "og:title", content: "The Science of BHI" },
      { property: "og:description", content: "Peer-reviewed in Cureus. Indexed on PubMed. Patent-pending scanning system." },
    ],
  }),
  component: SciencePage,
});

function SciencePage() {
  return (
    <SiteShell>
      <section className="px-6 pt-20 pb-12">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">The Science</p>
          <h1 className="mt-4 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            Published, indexed, <span className="bhi-grad-text">protected.</span>
          </h1>
          <p className="mt-6 text-lg text-foreground/65 max-w-2xl mx-auto leading-relaxed">
            BHI is documented in medical literature, indexed in the world's largest biomedical database. Built on a patent-pending scanning system.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold text-center">The Publications</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-center">
            The <span className="bhi-grad-text">proof.</span>
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            <a href="https://www.cureus.com/articles/493107-the-beauty-health-index-bhi-a-proposed-framework-for-quantifying-facial-aesthetic-health" target="_blank" rel="noreferrer" className="bhi-card p-7 group hover:-translate-y-1 transition">
              <FileText className="w-7 h-7 text-[#5b4bff]" />
              <div className="mt-4 text-xs uppercase tracking-wider text-foreground/50">Cureus · 2026</div>
              <h3 className="mt-2 font-bold text-lg leading-snug">The Beauty Health Index (BHI): A Proposed Framework for Quantifying Facial Aesthetic Health</h3>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-[#3a4cff] font-medium">Read paper <ExternalLink className="w-3.5 h-3.5" /></span>
            </a>
            <a href="https://pubmed.ncbi.nlm.nih.gov/42158409/" target="_blank" rel="noreferrer" className="bhi-card p-7 group hover:-translate-y-1 transition">
              <FileText className="w-7 h-7 text-[#5b4bff]" />
              <div className="mt-4 text-xs uppercase tracking-wider text-foreground/50">PubMed · Indexed</div>
              <h3 className="mt-2 font-bold text-lg leading-snug">Listed on the U.S. National Library of Medicine</h3>
              <p className="mt-2 text-sm text-foreground/60">PMID 42158409, indexed in the world's largest biomedical research database.</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-[#3a4cff] font-medium">Open PubMed <ExternalLink className="w-3.5 h-3.5" /></span>
            </a>
            <a href="https://aestheticmedicalpractitioner.com.au/news-events/new-framework-proposed-for-quantifying-facial-aesthetic-health/" target="_blank" rel="noreferrer" className="bhi-card p-7 group hover:-translate-y-1 transition">
              <FileText className="w-7 h-7 text-[#5b4bff]" />
              <div className="mt-4 text-xs uppercase tracking-wider text-foreground/50">Aesthetic Medical Practitioner · AU</div>
              <h3 className="mt-2 font-bold text-lg leading-snug">New framework proposed for quantifying facial aesthetic health</h3>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-[#3a4cff] font-medium">Read coverage <ExternalLink className="w-3.5 h-3.5" /></span>
            </a>
          </div>
        </div>
      </section>

      {/* PATENT */}
      <section className="px-6 py-24 bg-white/40">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="bhi-card p-10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-gradient-to-br from-[#c9b8ff] to-[#9d8cff] opacity-30 blur-2xl" />
            <ShieldCheck className="w-10 h-10 text-[#5b4bff]" />
            <div className="mt-6 text-xs uppercase tracking-widest text-[#5b4bff] font-semibold">Patent-pending</div>
            <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">A protected scanning system.</h3>
            <p className="mt-5 text-foreground/70 leading-relaxed">
              The BHI scanning system is the subject of a pending patent covering how a single smartphone capture is translated into 40 biologically grounded signals.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-xs text-foreground/55 bg-white/70 px-3 py-1.5 rounded-full border border-foreground/10">
              <Sparkles className="w-3.5 h-3.5 text-[#c9a84c]" /> Co-invented by our CTO Abdul Hannan
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">Defensible by design</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">Not just a score. <span className="bhi-grad-text">A system.</span></h2>
            <p className="mt-6 text-foreground/70 text-lg leading-relaxed">
              From capture, to feature extraction, to longitudinal scoring, BHI's pipeline is the result of years of clinical and engineering work, now formally protected.
            </p>
            <p className="mt-4 text-foreground/65 leading-relaxed">
              That's how we promise clinicians, partners and users a measure they can trust over time.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

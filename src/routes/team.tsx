import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import korinaPhoto from "@/assets/team-korina.png.asset.json";
import neilPhoto from "@/assets/team-neil.png.asset.json";
import speroPhoto from "@/assets/team-spero.png.asset.json";
import abdulPhoto from "@/assets/team-abdul.png.asset.json";
import thanosPhoto from "@/assets/team-thanos.png.asset.json";
import gustavPhoto from "@/assets/team-gustav.png.asset.json";
import vasPhoto from "@/assets/team-vas.png.asset.json";

const coreTeam = [
  { name: "Korina Alevrogianni, MD", title: "Founder & CEO", photo: korinaPhoto.url, bio: "A plastic surgeon, scientist and two-time bronze medalist at the World School Championships in Rhythmic Gymnastics. Korina built BHI from a single question: why has no one standardized the way we measure facial health? Trained across Athens and Paris with an Aesthetic Fellowship at Sorbonne University, she brings the precision of an elite athlete and the rigor of a published researcher to every decision she makes." },
  { name: "Spero Theodorou, MD", title: "Executive Chairman", photo: speroPhoto.url, bio: "One of the most decorated names in American aesthetic surgery. Founder & CEO of bodySCULPT® NYC, former CMO of InMode (Nasdaq: INMD), Professor of Surgery at Hofstra University and author of 47+ peer-reviewed publications. Featured on Good Morning America and CNN." },
  { name: "Neil M. Vranis, MD", title: "VP of Medical Affairs", photo: neilPhoto.url, bio: "Board-Certified Plastic Surgeon at Ghavami Plastic Surgery in Beverly Hills. Trained at NYU Langone and Johns Hopkins, with an Aesthetic Fellowship at USC. Neil brings the clinical depth and Beverly Hills standard of excellence that BHI is built to serve." },
  { name: "Abdul Hannan", title: "CTO", photo: abdulPhoto.url, bio: "A healthtech product builder and AI engineer with over a decade of experience turning complex ideas into scalable digital products. Co-Founder & CTO of AXON IT Solutions, with deep expertise in React Native, Node.js and AI-powered mobile platforms across healthcare, fintech and edtech. The architect behind the BHI app and co-inventor on the patent for our scanning system." },
];

const advisors = [
  { name: "Dr. Thanos Papadimitriou", title: "Strategic Advisor", photo: thanosPhoto.url, bio: "MIT Computer Science. PhD, UCLA Anderson School of Management. Venture Partner at Charge Ventures, New York. Adjunct Professor at NYU Stern School of Business. Former CEO of PNOĒ, scaling it to $15M ARR. Managing Director of mbriyo, where he helped launch 14 startups with 4 successful exits." },
  { name: "Gustav Stenbeck", title: "Strategic Advisor", photo: gustavPhoto.url, bio: "Entrepreneur, investor and keynote speaker based in Stockholm. Business angel who gets hands-on with startups and drives rapid growth. Former CEO of Mestro scaled 5x, led a 4x oversubscribed IPO on Nasdaq First North, acquired by EG in 2024. Venture Partner at Charge Ventures. Faculty at SDA Bocconi." },
  { name: "Vas Bakopoulos", title: "Strategic Advisor", photo: vasPhoto.url, bio: "SVP & Head of Insights and Research at MMA Global, NY. MIT EDP. Co-Founder of mbriyo. Adjunct Instructor at NYU. Keynote speaker on AI, brand strategy and marketing science. Reaches 20,000+ CMOs and marketing leaders weekly." },
];

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "The Team Behind BHI · Surgeons, Scientists & Operators" },
      { name: "description", content: "Meet the surgeons, scientists, engineers and operators building the Beauty Health Index and the advisory board guiding its growth." },
      { property: "og:title", content: "The Team Behind BHI" },
      { property: "og:description", content: "The minds behind BHI core team and advisory board." },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <SiteShell>
      <section className="relative px-6 pt-20 pb-28 bg-[#0b0a18] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40" style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(139,123,255,0.25), transparent 70%), radial-gradient(40% 40% at 80% 100%, rgba(201,168,76,0.15), transparent 70%)" }} />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block text-xs tracking-[0.3em] uppercase text-[#c9a84c] mb-4">Who We Are</div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">The minds behind <span className="bhi-grad-text">BHI</span></h1>
            <p className="mt-6 text-white/65 max-w-2xl mx-auto leading-relaxed">Surgeons, scientists, engineers and operators building the first standardised measure of facial aesthetic health.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {coreTeam.map((m) => (
              <div key={m.name} className="flex flex-col items-center text-center">
                <div className="relative w-40 h-40 rounded-full overflow-hidden ring-1 ring-white/15 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_20px_60px_-20px_rgba(139,123,255,0.5)]">
                  <img src={m.photo} alt={m.name} className="w-full h-full object-cover object-top" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{m.name}</h3>
                <div className="mt-1 text-sm tracking-wide text-[#c9a84c]">{m.title}</div>
                <p className="mt-4 text-sm leading-relaxed text-white/65 font-light max-w-sm">{m.bio}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 flex items-center gap-6">
            <div className="h-px flex-1 bg-white/15" />
            <div className="text-xs tracking-[0.3em] uppercase text-[#c9a84c]">Advisory Board</div>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-10">
            {advisors.map((m) => (
              <div key={m.name} className="flex flex-col items-center text-center">
                <div className="relative w-28 h-28 rounded-full overflow-hidden ring-1 ring-white/15 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_15px_40px_-15px_rgba(139,123,255,0.4)]">
                  <img src={m.photo} alt={m.name} className={`w-full h-full ${m.name === "Vas Bakopoulos" ? "object-contain" : "object-cover object-top"}`} />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{m.name}</h3>
                <div className="mt-1 text-xs tracking-wide text-[#c9a84c]">{m.title}</div>
                <p className="mt-3 text-sm leading-relaxed text-white/60 font-light max-w-sm">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

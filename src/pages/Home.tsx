import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useWaitlist } from "@/components/site/WaitlistDialog";
import SectionHeader from "@/components/site/SectionHeader";
import { ShieldCheck, RefreshCw, QrCode, ArrowRight, Sparkles, Recycle } from "lucide-react";
import heroImg from "@/assets/hero-jewellery.jpg";
import founderImg from "@/assets/founder.jpg";

const features = [
  { icon: ShieldCheck, title: "Certified 925 Silver", text: "Every piece independently tested and purity-assured." },
  { icon: RefreshCw, title: "50% Buyback Guarantee", text: "Return within 6–12 months for half its value, in store credit." },
  { icon: QrCode, title: "Digital Product Passport", text: "A unique QR identity tracing material, origin and lifecycle." },
];

const steps = [
  { n: "01", title: "Buy", text: "Choose a piece. Own it with confidence." },
  { n: "02", title: "Use", text: "Wear it freely — its value stays with you." },
  { n: "03", title: "Return", text: "Send it back for 50% store credit, repaired or recycled." },
];

const Home = () => {
  const { open } = useWaitlist();

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-tight grid lg:grid-cols-2 gap-12 lg:gap-20 py-16 lg:py-28 items-center">
          <div>
            <p className="eyebrow mb-6">Circular Jewellery · Pilot Collection</p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] text-ink">
              Silver Jewellery<br />Designed To<br />Retain Value.
            </h1>
            <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
              Value-backed, traceable and circular. We design silver jewellery
              with a guaranteed return system — so your purchase holds meaning
              long beyond the first wear.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="hero" size="xl" onClick={open} className="rounded-none">
                Join the Waitlist
              </Button>
              <Button variant="outlineInk" size="xl" asChild className="rounded-none">
                <Link to="/how-it-works">How It Works</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-peach-soft/40 rounded-sm -z-10" />
            <img
              src={heroImg}
              alt="Delicate silver jewellery on natural linen"
              width={1280}
              height={1280}
              className="w-full h-[500px] lg:h-[640px] object-cover shadow-[var(--shadow-soft)]"
            />
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="py-24 bg-cream-deep/40">
        <div className="container-tight">
          <SectionHeader
            eyebrow="The CIRQVA Promise"
            title="Three guarantees on every piece"
          />
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-card p-10 border border-border/60 shadow-[var(--shadow-card)] hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-14 h-14 bg-peach/30 flex items-center justify-center mb-6 rotate-45">
                  <f.icon className="w-6 h-6 text-ink -rotate-45" />
                </div>
                <h3 className="font-serif text-2xl text-ink mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CIRCULAR VALUE */}
      <section className="py-28">
        <div className="container-tight grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow mb-5">An Asset, Not An Expense</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
              Jewellery as a circular asset.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Most silver jewellery loses its value the moment it leaves the shop.
              CIRQVA flips the model: every piece is designed to re-enter the loop
              — repaired, refurbished, or responsibly recycled — while you keep
              half of its value back.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-peach pl-4">
                <p className="font-serif text-3xl text-ink">50%</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Guaranteed buyback</p>
              </div>
              <div className="border-l-2 border-peach pl-4">
                <p className="font-serif text-3xl text-ink">100%</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Traceable silver</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square bg-gradient-to-br from-peach-soft to-cream-deep flex items-center justify-center">
            <div className="grid grid-cols-2 gap-6 p-12 w-full">
              {[
                { icon: Sparkles, label: "Created" },
                { icon: ShieldCheck, label: "Owned" },
                { icon: RefreshCw, label: "Returned" },
                { icon: Recycle, label: "Reused" },
              ].map((s) => (
                <div key={s.label} className="bg-cream/80 backdrop-blur p-6 text-center">
                  <s.icon className="w-6 h-6 mx-auto text-ink mb-2" />
                  <p className="text-xs uppercase tracking-widest text-ink">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS PREVIEW */}
      <section className="py-24 bg-cream-deep/40">
        <div className="container-tight">
          <SectionHeader eyebrow="How It Works" title="A simple three-step loop" />
          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <p className="font-serif text-5xl text-peach mb-4">{s.n}</p>
                <h3 className="font-serif text-2xl text-ink mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link to="/how-it-works" className="inline-flex items-center gap-2 text-ink text-sm tracking-wider hover:gap-3 transition-all">
              See the full lifecycle <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28">
        <div className="container-tight">
          <div className="bg-ink text-cream p-12 md:p-20 text-center">
            <p className="eyebrow text-peach mb-5">Limited Pilot Release</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight max-w-3xl mx-auto">
              Be among the first to own circular silver.
            </h2>
            <p className="mt-6 text-cream/70 max-w-xl mx-auto">
              Join the waitlist for early access to our pilot collection and a
              founding-member buyback rate.
            </p>
            <Button variant="hero" size="xl" onClick={open} className="rounded-none mt-10">
              Join the Waitlist
            </Button>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-28 bg-cream-deep/40">
        <div className="container-tight grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-peach-soft/50 -z-10" />
            <img
              src={founderImg}
              alt="Indulekha Aravindan, Founder of CIRQVA"
              width={1024}
              height={1280}
              loading="lazy"
              className="w-full h-[560px] object-cover"
            />
          </div>
          <div>
            <p className="eyebrow mb-5">The Founder</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
              Indulekha Aravindan
            </h2>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mt-3">
              Founder, CIRQVA · MBA · London College of Fashion
            </p>
            <p className="mt-8 text-muted-foreground leading-relaxed">
              With a background in retail strategy, an MBA, and years of
              experience analysing how value behaves in fashion markets,
              Indulekha founded CIRQVA to challenge a quiet truth: jewellery is
              sold as forever, but treated as disposable.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              CIRQVA is her answer — a brand built on radical ethical
              transparency, financial logic, and authentic Indian craftsmanship
              meeting modern British design.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
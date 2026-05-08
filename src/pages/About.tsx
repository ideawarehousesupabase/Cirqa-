import SectionHeader from "@/components/site/SectionHeader";
import { Button } from "@/components/ui/button";
import { useWaitlist } from "@/components/site/WaitlistDialog";

const blocks = [
  {
    eyebrow: "The Problem",
    title: "Jewellery loses value the moment you wear it.",
    body: "Silver jewellery is sold as a keepsake but priced as a sunk cost. There's no resale trust, no traceability of materials, and the second-hand market is fragmented and opaque. Customers are left with pieces that depreciate quietly in a drawer.",
  },
  {
    eyebrow: "Our Solution",
    title: "Value retention, built into the product.",
    body: "Every CIRQVA piece launches with a Digital Product Passport, a verified material origin, and a 50% buyback guarantee. We design for return — so customers always have a clear, structured path to recover real value.",
  },
  {
    eyebrow: "Our Vision",
    title: "A circular jewellery economy.",
    body: "Sustainability and financial logic are not opposites. CIRQVA is building the model where every silver piece is a tracked, returnable, refurbishable asset — one that holds value for the customer, the maker, and the planet.",
  },
];

const About = () => {
  const { open } = useWaitlist();
  return (
    <div>
      <section className="py-24 lg:py-32 bg-cream-deep/40">
        <div className="container-tight">
          <SectionHeader
            eyebrow="About CIRQVA"
            title="Rethinking what silver jewellery should mean."
            subtitle="We are building a new category of jewellery — one that is owned, valued, and renewed instead of consumed and discarded."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-tight space-y-24">
          {blocks.map((b, i) => (
            <div
              key={b.title}
              className={`grid lg:grid-cols-12 gap-10 items-start ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="lg:col-span-4">
                <p className="eyebrow">{b.eyebrow}</p>
                <div className="w-16 h-px bg-peach mt-4" />
              </div>
              <div className="lg:col-span-8">
                <h3 className="font-serif text-3xl md:text-5xl text-ink leading-tight">
                  {b.title}
                </h3>
                <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                  {b.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-tight text-center">
          <Button variant="hero" size="xl" onClick={open} className="rounded-none">
            Join the Waitlist
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
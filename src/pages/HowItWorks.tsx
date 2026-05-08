import SectionHeader from "@/components/site/SectionHeader";
import { ShoppingBag, QrCode, Heart, RotateCcw, Recycle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWaitlist } from "@/components/site/WaitlistDialog";

const steps = [
  { icon: ShoppingBag, title: "Buy Jewellery", text: "Choose a piece from the pilot collection. Each one is hand-finished 925 silver, ethically sourced." },
  { icon: QrCode, title: "Get Your Digital Product Passport", text: "Every piece ships with a unique QR-based identity — material, weight, origin and certifications, all verifiable." },
  { icon: Heart, title: "Wear & Use", text: "Enjoy your jewellery freely. The DPP travels with the piece for its entire life." },
  { icon: RotateCcw, title: "Return for 50% Buyback", text: "Send your piece back any time within 6–12 months and receive 50% of its value as store credit." },
  { icon: Recycle, title: "Recycle / Reuse", text: "Returned pieces are repaired, refurbished, or responsibly recycled — keeping silver in circulation." },
];

const HowItWorks = () => {
  const { open } = useWaitlist();
  return (
    <div>
      <section className="py-24 lg:py-32 bg-cream-deep/40">
        <div className="container-tight">
          <SectionHeader
            eyebrow="The Lifecycle"
            title="How CIRQVA Works"
            subtitle="One simple loop. Five clear steps. Built around value retention from the very first wear."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-tight max-w-4xl">
          <div className="relative">
            <div className="absolute left-8 md:left-10 top-2 bottom-2 w-px bg-peach/50" aria-hidden />
            <div className="space-y-14">
              {steps.map((s, i) => (
                <div key={s.title} className="relative pl-24 md:pl-32">
                  <div className="absolute left-0 top-0 w-16 md:w-20 h-16 md:h-20 bg-peach/30 rotate-45 flex items-center justify-center">
                    <s.icon className="w-6 h-6 text-ink -rotate-45" />
                  </div>
                  <p className="font-serif text-peach text-xl">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-serif text-3xl text-ink mt-1">{s.title}</h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-tight">
          <div className="bg-ink text-cream p-12 text-center">
            <h2 className="font-serif text-3xl md:text-4xl">Ready to own jewellery that gives back?</h2>
            <Button variant="hero" size="xl" onClick={open} className="rounded-none mt-8">
              Join the Waitlist
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
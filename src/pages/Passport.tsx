import { useParams, Link, Navigate } from "react-router-dom";
import { products } from "@/data/products";
import { Check, Circle, ShoppingBag, RotateCcw, Recycle, Sparkles } from "lucide-react";

const Passport = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  if (!product) return <Navigate to="/products" replace />;

  const lifecycle = [
    { icon: Sparkles, label: "Created", date: "12 Jan 2026", done: true },
    { icon: ShoppingBag, label: "Sold", date: "Pending", done: true },
    { icon: Check, label: "Eligible for Return", date: "After Jul 2026", done: false, current: true },
    { icon: RotateCcw, label: "Returned", date: "—", done: false },
    { icon: Recycle, label: "Recycled / Reused", date: "—", done: false },
  ];

  return (
    <section className="py-16 lg:py-20">
      <div className="container-tight max-w-5xl">
        <Link to={`/products/${product.slug}`} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-ink">
          ← Back to Product
        </Link>

        <div className="mt-8 bg-card border border-border shadow-[var(--shadow-card)]">
          {/* Header */}
          <div className="bg-ink text-cream p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            <div>
              <p className="eyebrow text-peach">Digital Product Passport</p>
              <h1 className="font-serif text-4xl md:text-5xl mt-3">{product.name}</h1>
              <p className="text-cream/60 text-sm mt-3 tracking-wider">ID · {product.id}</p>
            </div>
            <div className="bg-cream p-4 flex items-center justify-center">
              {/* Faux QR */}
              <div className="w-32 h-32 grid grid-cols-8 grid-rows-8 gap-px">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${
                      [0,1,6,7,8,15,48,49,54,55,56,63].includes(i) || (i * 7) % 11 < 5
                        ? "bg-ink"
                        : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-b border-border">
            {[
              ["Material", product.material],
              ["Weight", product.weight],
              ["Origin", product.origin],
              ["Certification", "Verified · Assay Office"],
              ["Buyback Eligibility", "50% within 6–12 months"],
              ["Status", "Active · Owned"],
            ].map(([label, value]) => (
              <div key={label} className="p-6 border-t md:border-t-0 md:border-l border-border first:border-l-0 lg:[&:nth-child(4)]:border-l-0">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
                <p className="font-serif text-xl text-ink mt-2">{value}</p>
              </div>
            ))}
          </div>

          {/* Lifecycle */}
          <div className="p-8 md:p-12">
            <p className="eyebrow mb-6">Lifecycle Timeline</p>
            <div className="relative">
              <div className="absolute top-6 left-6 right-6 h-px bg-border hidden md:block" />
              <div className="grid md:grid-cols-5 gap-8">
                {lifecycle.map((step) => (
                  <div key={step.label} className="relative text-center">
                    <div
                      className={`relative z-10 w-12 h-12 mx-auto flex items-center justify-center border-2 ${
                        step.done
                          ? "bg-peach border-peach text-ink"
                          : step.current
                          ? "bg-cream border-peach text-ink"
                          : "bg-cream border-border text-muted-foreground"
                      } rotate-45`}
                    >
                      <step.icon className="w-4 h-4 -rotate-45" />
                    </div>
                    <p className={`mt-4 text-sm font-medium ${step.done || step.current ? "text-ink" : "text-muted-foreground"}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{step.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="px-8 md:px-12 pb-10">
            <div className="bg-cream-deep/60 p-5 text-sm text-muted-foreground flex items-start gap-3">
              <Circle className="w-4 h-4 text-peach flex-shrink-0 mt-0.5" />
              <span>
                This passport is the digital identity of your CIRQVA piece.
                It travels with the jewellery for life and is updated at every
                stage — sale, return, refurbishment, or recycling.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Passport;
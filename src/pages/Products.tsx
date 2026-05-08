import { Link } from "react-router-dom";
import SectionHeader from "@/components/site/SectionHeader";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const Products = () => (
  <div>
    <section className="py-24 lg:py-32 bg-cream-deep/40">
      <div className="container-tight">
        <SectionHeader
          eyebrow="Pilot Collection"
          title="A small, considered first edition."
          subtitle="Three pieces. Each with a Digital Product Passport and a 50% buyback guarantee."
        />
      </div>
    </section>

    <section className="py-20">
      <div className="container-tight grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p) => (
          <article
            key={p.id}
            className="bg-card border border-border/60 group hover:shadow-[var(--shadow-soft)] transition-shadow duration-500"
          >
            <Link to={`/products/${p.slug}`} className="block overflow-hidden bg-cream-deep">
              <img
                src={p.image}
                alt={p.name}
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Link>
            <div className="p-7">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.id}</p>
              <h3 className="font-serif text-2xl text-ink mt-2">{p.name}</h3>
              <div className="mt-5 flex items-baseline justify-between border-t border-border pt-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Price</p>
                  <p className="font-serif text-2xl text-ink">£{p.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-peach" style={{ filter: "brightness(0.85)" }}>Buyback</p>
                  <p className="font-serif text-2xl text-ink">£{p.buyback}</p>
                </div>
              </div>
              <Button asChild variant="outlineInk" className="w-full mt-6 rounded-none">
                <Link to={`/products/${p.slug}`}>View Details</Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);

export default Products;
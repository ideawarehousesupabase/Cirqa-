import { Link, useParams, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/data/products";
import { ShieldCheck, QrCode, RefreshCw, ArrowRight } from "lucide-react";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = getProduct(slug || "");
  if (!product) return <Navigate to="/products" replace />;

  return (
    <section className="py-16 lg:py-24">
      <div className="container-tight">
        <Link to="/products" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-ink">
          ← Back to Collection
        </Link>

        <div className="mt-10 grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="relative bg-cream-deep">
            <div className="absolute -inset-4 bg-peach-soft/40 -z-10" />
            <img
              src={product.image}
              alt={product.name}
              width={1024}
              height={1024}
              className="w-full aspect-square object-cover"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.id}</p>
            <h1 className="font-serif text-4xl md:text-5xl text-ink mt-3">{product.name}</h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">{product.tagline}</p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-card border border-border p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Price</p>
                <p className="font-serif text-3xl text-ink mt-1">£{product.price}</p>
              </div>
              <div className="bg-peach/30 border border-peach/40 p-5">
                <p className="text-xs uppercase tracking-wider text-ink/70">Guaranteed Buyback</p>
                <p className="font-serif text-3xl text-ink mt-1">£{product.buyback}</p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-cream-deep/60 border-l-2 border-peach">
              <p className="text-ink leading-relaxed">
                This piece comes with a <strong className="font-medium">guaranteed 50% buyback</strong> within 6–12 months —
                redeemable as store credit toward your next CIRQVA piece.
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-start gap-3"><ShieldCheck className="w-5 h-5 text-peach flex-shrink-0 mt-0.5" /> Independently certified {product.material}</li>
              <li className="flex items-start gap-3"><RefreshCw className="w-5 h-5 text-peach flex-shrink-0 mt-0.5" /> Eligible for return after 6 months of ownership</li>
              <li className="flex items-start gap-3"><QrCode className="w-5 h-5 text-peach flex-shrink-0 mt-0.5" /> Includes Digital Product Passport</li>
            </ul>

            <Button asChild variant="ink" size="xl" className="w-full mt-10 rounded-none">
              <Link to={`/passport/${product.id}`}>
                View Digital Product Passport <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
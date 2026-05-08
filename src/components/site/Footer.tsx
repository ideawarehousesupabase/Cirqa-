import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-ink text-cream/80 mt-32">
    <div className="container-tight py-16 grid md:grid-cols-4 gap-10">
      <div className="md:col-span-2">
        <div className="font-serif text-2xl tracking-[0.2em] text-cream">CIRQVA</div>
        <p className="mt-4 text-sm leading-relaxed max-w-sm text-cream/60">
          Circular silver jewellery with guaranteed value retention and a
          Digital Product Passport on every piece.
        </p>
      </div>
      <div>
        <p className="eyebrow text-peach mb-4">Explore</p>
        <ul className="space-y-2 text-sm">
          <li><Link to="/about" className="hover:text-cream">About</Link></li>
          <li><Link to="/how-it-works" className="hover:text-cream">How It Works</Link></li>
          <li><Link to="/products" className="hover:text-cream">Products</Link></li>
          <li><Link to="/contact" className="hover:text-cream">Contact</Link></li>
        </ul>
      </div>
      <div>
        <p className="eyebrow text-peach mb-4">Promise</p>
        <ul className="space-y-2 text-sm text-cream/60">
          <li>Certified 925 Silver</li>
          <li>50% Buyback Guarantee</li>
          <li>Digital Product Passport</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-cream/10">
      <div className="container-tight py-6 text-xs text-cream/40 flex justify-between">
        <span>© {new Date().getFullYear()} CIRQVA. All rights reserved.</span>
        <span>Prototype — concept validation</span>
      </div>
    </div>
  </footer>
);

export default Footer;
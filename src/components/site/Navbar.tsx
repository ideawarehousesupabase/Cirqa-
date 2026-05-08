import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWaitlist } from "./WaitlistDialog";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { open: openWaitlist } = useWaitlist();

  return (
    <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur-md border-b border-border/60">
      <div className="container-tight flex items-center justify-between h-20">
        <Link to="/" className="font-serif text-2xl tracking-[0.2em] text-ink">
          CIRQVA
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors ${
                  isActive ? "text-ink" : "text-muted-foreground hover:text-ink"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="outlineInk" onClick={openWaitlist} className="rounded-none tracking-[0.18em] text-xs uppercase">
            Join the Waitlist
          </Button>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-cream">
          <div className="container-tight py-4 flex flex-col gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-sm py-1 ${isActive ? "text-ink" : "text-muted-foreground"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button
              variant="hero"
              onClick={() => {
                setOpen(false);
                openWaitlist();
              }}
              className="rounded-none mt-2"
            >
              Join the Waitlist
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
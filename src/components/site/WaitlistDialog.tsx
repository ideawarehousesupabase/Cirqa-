import { useState, createContext, useContext, ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type Ctx = { open: () => void };
const WaitlistCtx = createContext<Ctx>({ open: () => {} });
export const useWaitlist = () => useContext(WaitlistCtx);

export const WaitlistProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "waitlist"), {
        email,
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      toast.success("You're on the list. We'll be in touch.");
      setTimeout(() => {
        setIsOpen(false);
        setSubmitted(false);
        setEmail("");
      }, 1600);
    } catch (error) {
      console.error("Error adding document: ", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <WaitlistCtx.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-cream border-border max-w-md">
          <DialogHeader>
            <p className="eyebrow mb-2">Early Access</p>
            <DialogTitle className="font-serif text-3xl text-ink">Join the Waitlist</DialogTitle>
            <DialogDescription className="text-muted-foreground pt-1">
              Be first to receive our pilot collection and a founding-member buyback rate.
            </DialogDescription>
          </DialogHeader>
          {submitted ? (
            <div className="py-8 text-center">
              <div className="inline-block w-12 h-12 rounded-full bg-peach/40 flex items-center justify-center mb-3">
                <span className="text-2xl">✓</span>
              </div>
              <p className="font-serif text-xl text-ink">Welcome to CIRQVA.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white border-border h-12"
                required
              />
              <Button type="submit" variant="hero" className="w-full h-12" disabled={isSubmitting}>
                {isSubmitting ? "Reserving..." : "Reserve My Place"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                No spam. Just one email when we launch.
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </WaitlistCtx.Provider>
  );
};
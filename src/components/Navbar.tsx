import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="font-display text-xl font-bold gradient-text">Alpha Squad</span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Gallery", "Timeline", "Chat"].map((item) => (
            <a key={item} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body">
              {item}
            </a>
          ))}
          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-display">
            Join Squad
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-card border-t border-border px-4 pb-4 space-y-3">
          {["Home", "Gallery", "Timeline", "Chat"].map((item) => (
            <a key={item} href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors font-body py-2">
              {item}
            </a>
          ))}
          <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display">
            Join Squad
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

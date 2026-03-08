import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <h3 className="font-display text-xl font-bold gradient-text mb-3">Alpha Squad</h3>
            <p className="text-muted-foreground text-sm font-body leading-relaxed">
              Where college memories live forever. Built with love for the squad.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li className="hover:text-foreground transition-colors cursor-pointer">About</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Gallery</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Timeline</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground font-body flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-primary" /> by Alpha Squad © 2024
          </p>
          <p className="text-xs text-muted-foreground/50 font-body">Friends forever, memories forever.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

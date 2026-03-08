import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-1.jpg";
import { Heart, Users, Camera, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Alpha Squad college friends laughing together"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, hsla(255, 70%, 15%, 0.7) 0%, hsla(230, 25%, 7%, 0.95) 100%)" }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-primary/30 animate-float" />
        <div className="absolute top-40 right-20 w-3 h-3 rounded-full bg-accent/20 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-40 left-1/4 w-2 h-2 rounded-full bg-primary/20 animate-float" style={{ animationDelay: "4s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <Heart className="w-4 h-4 text-accent" />
          <span className="text-sm text-secondary-foreground font-body">Est. 2021 — Forever Bonded</span>
        </div>

        <h1 className="font-display font-900 text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.4s", fontWeight: 900 }}>
          <span className="gradient-text">Alpha Squad</span>
          <br />
          <span className="text-foreground">College Memories</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-up font-body" style={{ animationDelay: "0.6s" }}>
          A place where friendships, moments, and memories live forever. 
          Relive every laugh, every adventure, every unforgettable day.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }}>
          <Link to="/signup">
            <Button size="lg" className="text-lg px-8 py-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold">
              Join Alpha Squad
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-xl border-border text-foreground hover:bg-secondary font-display font-semibold">
              Login
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 opacity-0 animate-fade-up" style={{ animationDelay: "1s" }}>
          {[
            { icon: Users, label: "Members", value: "24" },
            { icon: Camera, label: "Memories", value: "1,200+" },
            { icon: Heart, label: "Reactions", value: "8,500+" },
            { icon: MessageCircle, label: "Messages", value: "15K+" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-4">
              <stat.icon className="w-5 h-5 text-accent mx-auto mb-2" />
              <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1.5s" }}>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-slide-up" style={{ animation: "slide-up 1.5s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Camera, Heart } from "lucide-react";

const locations = [
  { name: "College Campus", lat: "19.0760", lng: "72.8777", emoji: "🏫", memories: 342, description: "Where it all began. Lectures, laughs, and everything in between." },
  { name: "Hostel Block B", lat: "19.0770", lng: "72.8790", emoji: "🏠", memories: 156, description: "Late nights, early mornings, and the best roommates ever." },
  { name: "College Café", lat: "19.0755", lng: "72.8765", emoji: "☕", memories: 89, description: "Our unofficial meeting point. Chai and conversations." },
  { name: "Goa, India", lat: "15.2993", lng: "74.1240", emoji: "🏖️", memories: 92, description: "The trip that defined Alpha Squad. Beaches and bonfires." },
  { name: "Sports Ground", lat: "19.0745", lng: "72.8800", emoji: "⚽", memories: 67, description: "Victories, defeats, and everything in between." },
  { name: "Library", lat: "19.0765", lng: "72.8780", emoji: "📚", memories: 45, description: "Where 'studying' turned into gossip sessions." },
  { name: "Canteen", lat: "19.0758", lng: "72.8772", emoji: "🍕", memories: 78, description: "Samosas at 10 AM. Every. Single. Day." },
  { name: "Auditorium", lat: "19.0762", lng: "72.8785", emoji: "🎭", memories: 34, description: "Fests, performances, and standing ovations." },
];

const MemoryMap = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">Memory Map</h1>
          <p className="text-muted-foreground font-body mt-3">Every place has a story. Here are ours.</p>
        </div>

        {/* Map visualization (stylized grid) */}
        <div className="glass-card rounded-2xl p-8 mb-12 relative overflow-hidden">
          {/* Decorative grid background */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 relative">
            {locations.map((loc) => (
              <div
                key={loc.name}
                className="glass-card rounded-xl p-4 hover-lift cursor-pointer group text-center"
              >
                <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">{loc.emoji}</span>
                <h3 className="font-display font-semibold text-foreground text-sm">{loc.name}</h3>
                <p className="text-xs text-muted-foreground font-body mt-1 line-clamp-2">{loc.description}</p>
                <div className="flex items-center justify-center gap-2 mt-3 text-xs text-muted-foreground font-body">
                  <Camera className="w-3 h-3 text-primary" />
                  <span>{loc.memories} memories</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured locations */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Top Locations</h2>
        <div className="space-y-4">
          {locations.slice(0, 4).map((loc, i) => (
            <div key={loc.name} className="glass-card rounded-xl p-5 flex items-center gap-5 hover-lift cursor-pointer">
              <div className="text-3xl w-12 text-center">{loc.emoji}</div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-foreground">{loc.name}</h3>
                <p className="text-sm text-muted-foreground font-body">{loc.description}</p>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-foreground">{loc.memories}</p>
                <p className="text-xs text-muted-foreground font-body">memories</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MemoryMap;

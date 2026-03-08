import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, MessageCircle, Calendar } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory4 from "@/assets/memory-4.jpg";

const onThisDayMemories = [
  {
    year: 2022,
    yearsAgo: 3,
    title: "Alpha Squad Goa Trip 🏖️",
    description: "Three years ago today, we hit the beaches of Goa for the first time. Sunsets, laughter, and memories that last a lifetime.",
    image: memory2,
    likes: 98,
    comments: 15,
  },
  {
    year: 2023,
    yearsAgo: 2,
    title: "Late Night Study Session Turned Party 🍕",
    description: "Two years ago, we were supposed to study for exams but ended up ordering 6 pizzas and watching movies till dawn.",
    image: memory4,
    likes: 67,
    comments: 12,
  },
  {
    year: 2023,
    yearsAgo: 2,
    title: "College Fest Backstage Madness 🎉",
    description: "Behind the scenes of the fest that changed everything. The chaos, the energy, the squad pulling it all together.",
    image: memory1,
    likes: 142,
    comments: 28,
  },
];

const OnThisDay = () => {
  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", { month: "long", day: "numeric" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-4">
            <Calendar className="w-4 h-4 text-accent" />
            <span className="text-sm text-secondary-foreground font-body">{dateStr}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">On This Day</h1>
          <p className="text-muted-foreground font-body mt-3">Memories from this date in past years.</p>
        </div>

        {onThisDayMemories.length > 0 ? (
          <div className="space-y-8">
            {onThisDayMemories.map((memory, i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden hover-lift">
                <div className="relative">
                  <img src={memory.image} alt={memory.title} className="w-full aspect-video object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="glass-card rounded-full px-4 py-1.5 text-sm font-display font-semibold text-foreground">
                      {memory.yearsAgo} {memory.yearsAgo === 1 ? "year" : "years"} ago
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-accent font-body font-medium uppercase tracking-widest mb-2">{memory.year}</p>
                  <h3 className="font-display text-xl font-bold text-foreground">{memory.title}</h3>
                  <p className="text-sm text-muted-foreground font-body mt-2 leading-relaxed">{memory.description}</p>
                  <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground font-body">
                    <span className="flex items-center gap-1"><Heart className="w-4 h-4 text-primary" /> {memory.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> {memory.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-2xl">
            <p className="text-4xl mb-4">📸</p>
            <p className="text-foreground font-display text-lg">No memories from this date yet.</p>
            <p className="text-muted-foreground font-body text-sm mt-1">Keep making memories — they'll show up here in the future!</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default OnThisDay;

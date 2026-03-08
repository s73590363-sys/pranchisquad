import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Trophy, Crown, Star, ThumbsUp } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";

const categories = [
  {
    id: 1,
    title: "Funniest Moment",
    emoji: "😂",
    nominees: [
      { id: 1, title: "Rahul's accidental stage dive", votes: 45, image: memory1 },
      { id: 2, title: "Priya's exam day mix-up", votes: 38, image: memory6 },
      { id: 3, title: "Dev sleeping in the library", votes: 52, image: memory2 },
    ],
  },
  {
    id: 2,
    title: "Best Trip",
    emoji: "🏔️",
    nominees: [
      { id: 4, title: "Goa 2022", votes: 89, image: memory2 },
      { id: 5, title: "Mountain Trek 2023", votes: 67, image: memory5 },
      { id: 6, title: "College Road Trip", votes: 45, image: memory6 },
    ],
  },
  {
    id: 3,
    title: "Most Legendary Day",
    emoji: "🔥",
    nominees: [
      { id: 7, title: "College Fest 2023", votes: 142, image: memory1 },
      { id: 8, title: "Graduation Day", votes: 134, image: memory5 },
      { id: 9, title: "Sports Day Victory", votes: 78, image: memory6 },
    ],
  },
  {
    id: 4,
    title: "Best Photo",
    emoji: "📸",
    nominees: [
      { id: 10, title: "Sunset at Goa Beach", votes: 98, image: memory2 },
      { id: 11, title: "Graduation Caps Throw", votes: 112, image: memory5 },
      { id: 12, title: "Squad Group Photo", votes: 87, image: memory1 },
    ],
  },
];

const hallOfFame = [
  { title: "Most Legendary Day", winner: "College Fest 2023", image: memory1, emoji: "🔥" },
  { title: "Best Photo", winner: "Graduation Caps Throw", image: memory5, emoji: "📸" },
  { title: "Best Trip", winner: "Goa 2022", image: memory2, emoji: "🏔️" },
];

const Awards = () => {
  const [votedItems, setVotedItems] = useState<Set<number>>(new Set());

  const vote = (nomineeId: number) => {
    setVotedItems((prev) => {
      const next = new Set(prev);
      if (next.has(nomineeId)) next.delete(nomineeId);
      else next.add(nomineeId);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <Crown className="w-10 h-10 text-accent mx-auto mb-3" />
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">Memory Awards</h1>
          <p className="text-muted-foreground font-body mt-3">Vote for the best moments. Winners enter the Hall of Fame!</p>
        </div>

        {/* Hall of Fame */}
        <div className="mb-16">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-accent" /> Hall of Fame
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {hallOfFame.map((item, i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden hover-lift">
                <div className="relative aspect-video">
                  <img src={item.image} alt={item.winner} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute top-3 right-3 text-2xl">{item.emoji}</div>
                  <div className="absolute bottom-3 left-3">
                    <p className="text-xs text-accent font-body font-medium uppercase tracking-widest">{item.title}</p>
                    <p className="font-display font-bold text-foreground">{item.winner}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voting */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
          <Star className="w-6 h-6 text-accent" /> Vote Now
        </h2>

        <div className="space-y-10">
          {categories.map((cat) => (
            <div key={cat.id}>
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                {cat.emoji} {cat.title}
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {cat.nominees.map((nominee) => {
                  const hasVoted = votedItems.has(nominee.id);
                  return (
                    <div key={nominee.id} className={`glass-card rounded-xl overflow-hidden hover-lift cursor-pointer ${hasVoted ? "ring-2 ring-primary" : ""}`}>
                      <div className="relative aspect-video">
                        <img src={nominee.image} alt={nominee.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <p className="font-display font-semibold text-foreground text-sm">{nominee.title}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-sm text-muted-foreground font-body">{nominee.votes + (hasVoted ? 1 : 0)} votes</span>
                          <Button
                            size="sm"
                            variant={hasVoted ? "default" : "outline"}
                            onClick={() => vote(nominee.id)}
                            className={hasVoted ? "bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-secondary"}
                          >
                            <ThumbsUp className="w-3 h-3 mr-1" /> {hasVoted ? "Voted" : "Vote"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Awards;

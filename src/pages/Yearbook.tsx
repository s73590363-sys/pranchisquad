import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const yearbookEntries = [
  { name: "Arjun Sharma", initials: "AR", nickname: "The Planner", color: "from-primary to-blue-500", quote: "If there's a trip to plan, I'm your guy. Alpha Squad forever! 🏔️", achievements: ["Trip Planner", "Most Active"], bestMemory: "Goa Trip 2022" },
  { name: "Priya Kapoor", initials: "PR", nickname: "The Organizer", color: "from-pink-500 to-primary", quote: "The one who kept the squad together, one event at a time. ❤️", achievements: ["Event Queen", "Best Photos"], bestMemory: "College Fest 2023" },
  { name: "Rahul Verma", initials: "RA", nickname: "The Jokester", color: "from-accent to-orange-500", quote: "Life's too short to be serious. Laugh more, worry less! 😂", achievements: ["Funniest", "Class Clown"], bestMemory: "Hostel Prank War" },
  { name: "Sneha Patel", initials: "SN", nickname: "The Sweetheart", color: "from-green-500 to-teal-500", quote: "Every moment with the squad was a blessing. Love you all! 💚", achievements: ["Most Caring", "Best Friend"], bestMemory: "Birthday Surprise" },
  { name: "Vikram Singh", initials: "VK", nickname: "The Athlete", color: "from-primary to-purple-400", quote: "From the sports field to life's field — Alpha Squad runs deep. 💪", achievements: ["Sports Star", "Captain"], bestMemory: "Sports Day Victory" },
  { name: "Kavya Reddy", initials: "KV", nickname: "The Artist", color: "from-accent to-yellow-500", quote: "College gave me friends who became family. That's the real art. 🎨", achievements: ["Creative Genius", "Best Doodler"], bestMemory: "Art Exhibition" },
  { name: "Dev Mehta", initials: "DV", nickname: "The Coder", color: "from-blue-500 to-cyan-500", quote: "Console.log('Alpha Squad is the best team ever'); 💻", achievements: ["Tech Wizard", "Hackathon Winner"], bestMemory: "All-night Coding" },
  { name: "Ananya Roy", initials: "AN", nickname: "The Singer", color: "from-rose-500 to-pink-500", quote: "Music brought us together, memories kept us close. 🎵", achievements: ["Best Voice", "Stage Queen"], bestMemory: "Farewell Performance" },
];

const Yearbook = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const goToPage = (page: number) => {
    if (page < 0 || page >= yearbookEntries.length || isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsFlipping(false);
    }, 300);
  };

  const entry = yearbookEntries[currentPage];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">Digital Yearbook</h1>
          <p className="text-muted-foreground font-body mt-3">Alpha Squad — Batch of 2024</p>
        </div>

        {/* Book */}
        <div className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${isFlipping ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}>
          {/* Header */}
          <div className={`bg-gradient-to-br ${entry.color} p-8 text-center`}>
            <div className="w-24 h-24 rounded-full bg-background/20 flex items-center justify-center text-primary-foreground font-display font-bold text-3xl mx-auto mb-4 ring-4 ring-primary-foreground/20">
              {entry.initials}
            </div>
            <h2 className="font-display text-2xl font-bold text-primary-foreground">{entry.name}</h2>
            <p className="text-primary-foreground/80 font-body text-sm mt-1">aka "{entry.nickname}"</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Quote */}
            <div className="flex gap-3 mb-6">
              <Quote className="w-6 h-6 text-accent shrink-0 mt-1" />
              <p className="text-lg text-secondary-foreground font-body italic leading-relaxed">{entry.quote}</p>
            </div>

            {/* Achievements */}
            <div className="mb-6">
              <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-widest mb-3">Achievements</h4>
              <div className="flex flex-wrap gap-2">
                {entry.achievements.map((a) => (
                  <span key={a} className="glass-card rounded-full px-4 py-1.5 text-sm font-body text-accent">🏆 {a}</span>
                ))}
              </div>
            </div>

            {/* Best Memory */}
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-widest mb-2">Best Memory</h4>
              <p className="text-muted-foreground font-body">⭐ {entry.bestMemory}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between p-6 border-t border-border">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 font-body transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <span className="text-sm text-muted-foreground font-body">
              {currentPage + 1} / {yearbookEntries.length}
            </span>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === yearbookEntries.length - 1}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 font-body transition-colors"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Page dots */}
        <div className="flex justify-center gap-2 mt-6">
          {yearbookEntries.map((_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === currentPage ? "bg-primary w-6" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Yearbook;

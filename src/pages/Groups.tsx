import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, MessageCircle, Image, Calendar, Lock, Plus } from "lucide-react";

const groups = [
  {
    name: "Hostel Squad",
    emoji: "🏠",
    members: 8,
    lastMessage: "Priya: Remember the midnight Maggi sessions?",
    color: "from-primary to-blue-500",
  },
  {
    name: "Project Team Alpha",
    emoji: "💻",
    members: 5,
    lastMessage: "Dev: Final presentation was 🔥",
    color: "from-green-500 to-teal-500",
  },
  {
    name: "Goa Trip Gang",
    emoji: "🏖️",
    members: 12,
    lastMessage: "Rahul: We need to plan Goa 2.0!",
    color: "from-accent to-orange-500",
  },
  {
    name: "Lab Partners",
    emoji: "🔬",
    members: 4,
    lastMessage: "Sneha: Those lab reports were something else 😂",
    color: "from-pink-500 to-primary",
  },
  {
    name: "Cricket XI",
    emoji: "🏏",
    members: 11,
    lastMessage: "Vikram: Inter-college trophy still hits different!",
    color: "from-indigo-500 to-primary",
  },
  {
    name: "Birthday Planning",
    emoji: "🎂",
    members: 6,
    lastMessage: "Kavya: Rohan's surprise is SET!",
    color: "from-rose-500 to-pink-500",
  },
];

const Groups = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Sub Squads</h1>
            <p className="text-muted-foreground font-body mt-1">Smaller groups, bigger memories.</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-display">
            <Plus className="w-4 h-4 mr-1" /> Create Group
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {groups.map((group) => (
            <div key={group.name} className="glass-card rounded-2xl p-5 hover-lift cursor-pointer group">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center text-2xl shrink-0`}>
                  {group.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-foreground">{group.name}</h3>
                  <p className="text-xs text-muted-foreground font-body flex items-center gap-1 mt-0.5">
                    <Users className="w-3 h-3" /> {group.members} members
                  </p>
                  <p className="text-sm text-muted-foreground font-body mt-2 truncate">{group.lastMessage}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <span className="glass-card rounded-full px-3 py-1 text-xs font-body text-muted-foreground flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" /> Chat
                </span>
                <span className="glass-card rounded-full px-3 py-1 text-xs font-body text-muted-foreground flex items-center gap-1">
                  <Image className="w-3 h-3" /> Gallery
                </span>
                <span className="glass-card rounded-full px-3 py-1 text-xs font-body text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Events
                </span>
                <span className="glass-card rounded-full px-3 py-1 text-xs font-body text-muted-foreground flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Private
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Groups;

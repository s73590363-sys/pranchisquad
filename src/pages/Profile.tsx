import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Camera, MapPin, Calendar, Heart, MessageCircle, Users, Award, Edit } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import heroImage from "@/assets/hero-1.jpg";

const profileData = {
  name: "Arjun Sharma",
  bio: "The one who always planned the trips 🏔️ | Batch of 2024 | Alpha Squad forever",
  batchYear: 2024,
  friends: 23,
  memories: 156,
  achievements: ["Trip Planner", "Most Active", "Photo King"],
};

const uploads = [
  { src: memory1, likes: 45, comments: 12 },
  { src: memory2, likes: 89, comments: 23 },
  { src: memory3, likes: 34, comments: 8 },
  { src: memory4, likes: 67, comments: 18 },
];

const Profile = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Cover Photo */}
      <div className="relative h-64 sm:h-80 mt-16">
        <img src={heroImage} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <button className="absolute top-4 right-4 glass-card rounded-lg px-3 py-2 text-sm text-foreground font-body flex items-center gap-2 hover:bg-secondary/50 transition-colors">
          <Camera className="w-4 h-4" /> Edit Cover
        </button>
      </div>

      {/* Profile Info */}
      <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-10">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-4xl ring-4 ring-background">
            AR
          </div>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <h1 className="font-display text-3xl font-bold text-foreground">{profileData.name}</h1>
              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary font-body w-fit">
                <Edit className="w-3 h-3 mr-1" /> Edit Profile
              </Button>
            </div>
            <p className="text-muted-foreground font-body mt-2">{profileData.bio}</p>
            <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground font-body">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Batch {profileData.batchYear}</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Mumbai, India</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { icon: Users, label: "Friends", value: profileData.friends },
            { icon: Camera, label: "Memories", value: profileData.memories },
            { icon: Award, label: "Awards", value: profileData.achievements.length },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
              <stat.icon className="w-5 h-5 text-accent mx-auto mb-1" />
              <p className="text-xl font-display font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground font-body">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="mt-8">
          <h3 className="font-display text-lg font-semibold text-foreground mb-3">Achievements</h3>
          <div className="flex flex-wrap gap-2">
            {profileData.achievements.map((a) => (
              <span key={a} className="glass-card rounded-full px-4 py-1.5 text-sm font-body text-accent">
                🏆 {a}
              </span>
            ))}
          </div>
        </div>

        {/* Uploaded Memories */}
        <div className="mt-10 mb-16">
          <h3 className="font-display text-lg font-semibold text-foreground mb-4">Uploaded Memories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {uploads.map((u, i) => (
              <div key={i} className="memory-grid-item group relative aspect-square">
                <img src={u.src} alt="Memory" className="w-full h-full object-cover transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <div className="flex gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-primary" />{u.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{u.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;

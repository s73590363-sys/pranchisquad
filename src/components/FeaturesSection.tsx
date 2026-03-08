import { Camera, MessageCircle, Clock, Shield, Image, Users } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Share Photos & Videos",
    description: "Upload and relive your favorite moments with the squad.",
  },
  {
    icon: MessageCircle,
    title: "Group Chat",
    description: "Stay connected with real-time messaging and reactions.",
  },
  {
    icon: Clock,
    title: "Memory Timeline",
    description: "Walk through your college years, one memory at a time.",
  },
  {
    icon: Shield,
    title: "Private Community",
    description: "Your memories are safe — only squad members can access.",
  },
  {
    icon: Image,
    title: "Smart Gallery",
    description: "Organized albums by events, trips, and fun moments.",
  },
  {
    icon: Users,
    title: "Sub Squads",
    description: "Create smaller groups for hostel mates, project teams, and more.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-body text-sm font-medium tracking-widest uppercase">What We Offer</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-foreground">
            Everything Your Squad Needs
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto font-body">
            A dedicated space to keep your college bonds alive, no matter where life takes you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="glass-card rounded-2xl p-7 hover-lift group cursor-default"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

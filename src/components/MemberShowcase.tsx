import { Users, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

const gradients = [
  "from-primary to-blue-500",
  "from-pink-500 to-primary",
  "from-accent to-orange-500",
  "from-green-500 to-teal-500",
  "from-primary to-purple-400",
  "from-rose-500 to-pink-500",
  "from-blue-500 to-cyan-500",
  "from-accent to-yellow-500",
  "from-indigo-500 to-primary",
  "from-pink-400 to-rose-500",
  "from-teal-500 to-green-500",
  "from-primary to-indigo-500",
];

const MemberShowcase = () => {
  const { data: members = [], isLoading } = useQuery({
    queryKey: ["members"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, user_id, full_name, avatar_url")
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-body text-sm font-medium tracking-widest uppercase">The Squad</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-foreground">
            Meet Alpha Squad
          </h2>
          <p className="text-muted-foreground mt-4 font-body">The people who made college unforgettable.</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
        ) : (
          <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
            {members.map((member, i) => {
              const name = member.full_name || "Member";
              const initials = name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2) || "??";
              const gradient = gradients[i % gradients.length];

              return (
                <div key={member.id} className="flex flex-col items-center group cursor-pointer">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-foreground font-display font-bold text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300 ring-2 ring-border group-hover:ring-primary/50 overflow-hidden`}>
                    {member.avatar_url ? (
                      <img src={member.avatar_url} alt={name} className="w-full h-full object-cover" />
                    ) : (
                      initials
                    )}
                  </div>
                  <span className="mt-2 text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors font-body">
                    {name.split(" ")[0]}
                  </span>
                </div>
              );
            })}
            <Link to="/signup" className="flex flex-col items-center group cursor-pointer">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center text-muted-foreground group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                <span className="text-2xl">+</span>
              </div>
              <span className="mt-2 text-xs sm:text-sm text-muted-foreground font-body">Join Us</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default MemberShowcase;

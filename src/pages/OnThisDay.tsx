import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, MessageCircle, Calendar, ImageOff, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { format } from "date-fns";

const OnThisDay = () => {
  const { user } = useAuth();
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const dateStr = today.toLocaleDateString("en-US", { month: "long", day: "numeric" });

  const { data: memories = [], isLoading } = useQuery({
    queryKey: ["on-this-day", month, day],
    queryFn: async () => {
      // Get posts from the same month/day in previous years
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;

      const filtered = data.filter((post) => {
        const postDate = new Date(post.created_at);
        return (
          postDate.getMonth() + 1 === month &&
          postDate.getDate() === day &&
          postDate.getFullYear() < today.getFullYear()
        );
      });

      // Fetch profiles
      const userIds = [...new Set(filtered.map((p) => p.user_id))];
      const { data: profiles } = userIds.length > 0
        ? await supabase.from("profiles").select("*").in("user_id", userIds)
        : { data: [] };
      const profileMap = new Map((profiles || []).map((p) => [p.user_id, p]));

      // Fetch comment counts
      const postIds = filtered.map((p) => p.id);
      const { data: comments } = postIds.length > 0
        ? await supabase.from("post_comments").select("post_id").in("post_id", postIds)
        : { data: [] };
      const commentCounts = new Map<string, number>();
      comments?.forEach((c) => commentCounts.set(c.post_id, (commentCounts.get(c.post_id) || 0) + 1));

      return filtered.map((post) => {
        const postYear = new Date(post.created_at).getFullYear();
        return {
          ...post,
          profile: profileMap.get(post.user_id),
          yearsAgo: today.getFullYear() - postYear,
          year: postYear,
          comments_count: commentCounts.get(post.id) || 0,
        };
      });
    },
    enabled: !!user,
  });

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

        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : memories.length > 0 ? (
          <div className="space-y-8">
            {memories.map((memory: any) => (
              <div key={memory.id} className="glass-card rounded-2xl overflow-hidden hover-lift">
                {memory.image_url && (
                  <div className="relative">
                    <img src={memory.image_url} alt={memory.caption} className="w-full aspect-video object-cover" loading="lazy" />
                    <div className="absolute top-4 left-4">
                      <span className="glass-card rounded-full px-4 py-1.5 text-sm font-display font-semibold text-foreground">
                        {memory.yearsAgo} {memory.yearsAgo === 1 ? "year" : "years"} ago
                      </span>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs text-accent font-body font-medium uppercase tracking-widest mb-2">{memory.year}</p>
                  <p className="font-display text-lg font-semibold text-foreground">
                    {memory.profile?.full_name || "Unknown member"}
                  </p>
                  {memory.caption && (
                    <p className="text-sm text-muted-foreground font-body mt-2 leading-relaxed">{memory.caption}</p>
                  )}
                  <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground font-body">
                    <span className="flex items-center gap-1"><Heart className="w-4 h-4 text-primary" /> {memory.likes_count}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> {memory.comments_count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-2xl">
            <ImageOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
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

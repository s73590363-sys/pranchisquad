import { Heart, MessageCircle, ImageOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

const MemoriesGrid = () => {
  const { data: memories = [], isLoading } = useQuery({
    queryKey: ["recent-memories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("id, caption, image_url, likes_count, location")
        .not("image_url", "is", null)
        .order("created_at", { ascending: false })
        .limit(6);
      if (error) throw error;

      // Fetch comment counts
      const postIds = data.map((p) => p.id);
      const { data: comments } = await supabase
        .from("post_comments")
        .select("post_id")
        .in("post_id", postIds);

      const commentCounts = new Map<string, number>();
      comments?.forEach((c) => commentCounts.set(c.post_id, (commentCounts.get(c.post_id) || 0) + 1));

      return data.map((post, i) => ({
        ...post,
        comments_count: commentCounts.get(post.id) || 0,
        span: i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : "",
      }));
    },
  });

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-body text-sm font-medium tracking-widest uppercase">Latest Uploads</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-foreground">
            Fresh Memories
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`bg-secondary rounded-xl animate-pulse ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : ""}`} />
            ))}
          </div>
        ) : memories.length === 0 ? (
          <div className="text-center py-16 glass-card rounded-2xl">
            <ImageOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-display text-lg">No memories uploaded yet.</p>
            <p className="text-muted-foreground font-body text-sm mt-1">
              <Link to="/login" className="text-primary hover:underline">Sign in</Link> and share the first memory!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
            {memories.map((memory) => (
              <div
                key={memory.id}
                className={`memory-grid-item group relative ${memory.span}`}
              >
                <img
                  src={memory.image_url!}
                  alt={memory.caption || "Memory"}
                  className="w-full h-full object-cover transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h4 className="font-display font-semibold text-foreground text-sm md:text-base line-clamp-2">
                    {memory.caption || "Untitled Memory"}
                  </h4>
                  <div className="flex gap-4 mt-2 text-muted-foreground text-xs">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-primary" />{memory.likes_count}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{memory.comments_count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MemoriesGrid;

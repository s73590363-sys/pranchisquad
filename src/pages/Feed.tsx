import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageCircle, Share2, MapPin, Image, Video, Send, MoreHorizontal, Loader2, Trash2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

const Feed = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newPost, setNewPost] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [location, setLocation] = useState("");
  const [showLocationInput, setShowLocationInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch posts with profiles
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const { data: postsData, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;

      // Fetch profiles and likes for each post
      const userIds = [...new Set(postsData.map((p) => p.user_id))];
      const { data: profiles } = await supabase.from("profiles").select("*").in("user_id", userIds);
      const profileMap = new Map(profiles?.map((p) => [p.user_id, p]) || []);

      // Fetch user's likes
      const { data: userLikes } = await supabase
        .from("post_likes")
        .select("post_id")
        .eq("user_id", user!.id);
      const likedSet = new Set(userLikes?.map((l) => l.post_id) || []);

      // Fetch comments with profiles
      const postIds = postsData.map((p) => p.id);
      const { data: comments } = await supabase
        .from("post_comments")
        .select("*")
        .in("post_id", postIds)
        .order("created_at", { ascending: true });

      const commentUserIds = [...new Set(comments?.map((c) => c.user_id) || [])];
      const { data: commentProfiles } = commentUserIds.length > 0
        ? await supabase.from("profiles").select("*").in("user_id", commentUserIds)
        : { data: [] };
      const commentProfileMap = new Map((commentProfiles || []).map((p) => [p.user_id, p] as const));

      return postsData.map((post) => ({
        ...post,
        profile: profileMap.get(post.user_id),
        liked: likedSet.has(post.id),
        comments: (comments || [])
          .filter((c) => c.post_id === post.id)
          .map((c) => ({ ...c, profile: commentProfileMap.get(c.user_id) })),
      }));
    },
    enabled: !!user,
  });

  // Create post mutation
  const createPost = useMutation({
    mutationFn: async () => {
      let imageUrl: string | null = null;
      if (selectedImage && user) {
        const ext = selectedImage.name.split(".").pop();
        const path = `${user.id}/${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage.from("post-images").upload(path, selectedImage);
        if (uploadError) throw uploadError;
        const { data: urlData } = supabase.storage.from("post-images").getPublicUrl(path);
        imageUrl = urlData.publicUrl;
      }

      const { error } = await supabase.from("posts").insert({
        user_id: user!.id,
        caption: newPost,
        image_url: imageUrl,
        location: location || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setNewPost("");
      setSelectedImage(null);
      setImagePreview(null);
      setLocation("");
      setShowLocationInput(false);
      toast({ title: "Memory shared! ✨" });
    },
    onError: (err: any) => toast({ title: "Failed to post", description: err.message, variant: "destructive" }),
  });

  // Like/unlike mutation
  const toggleLike = useMutation({
    mutationFn: async ({ postId, liked }: { postId: string; liked: boolean }) => {
      if (liked) {
        await supabase.from("post_likes").delete().eq("post_id", postId).eq("user_id", user!.id);
      } else {
        await supabase.from("post_likes").insert({ post_id: postId, user_id: user!.id });
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  // Comment mutation
  const addComment = useMutation({
    mutationFn: async ({ postId, content }: { postId: string; content: string }) => {
      const { error } = await supabase.from("post_comments").insert({
        post_id: postId,
        user_id: user!.id,
        content,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  // Delete post mutation
  const deletePost = useMutation({
    mutationFn: async (postId: string) => {
      const { error } = await supabase.from("posts").delete().eq("id", postId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast({ title: "Post deleted" });
    },
  });

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const userInitials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "ME";

  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 pt-24 pb-16">
        <h1 className="font-display text-3xl font-bold text-foreground mb-8">Memories Feed</h1>

        {/* Create Post */}
        <div className="glass-card rounded-2xl p-5 mb-8">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-sm shrink-0">
              {userInitials}
            </div>
            <div className="flex-1">
              <Textarea
                placeholder="Share a memory with the squad..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body resize-none min-h-[80px]"
              />
              {imagePreview && (
                <div className="relative mt-2">
                  <img src={imagePreview} alt="Preview" className="rounded-lg max-h-48 object-cover" />
                  <button onClick={() => { setSelectedImage(null); setImagePreview(null); }} className="absolute top-1 right-1 bg-background/80 rounded-full p-1 text-foreground hover:bg-background">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
              {showLocationInput && (
                <input
                  placeholder="Add location..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-2 w-full bg-secondary rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground font-body border border-border outline-none focus:ring-1 focus:ring-primary"
                />
              )}
              <div className="flex items-center justify-between mt-3">
                <div className="flex gap-2">
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageSelect} />
                  <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                    <Image className="w-4 h-4" /> Photo
                  </button>
                  <button onClick={() => setShowLocationInput(!showLocationInput)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                    <MapPin className="w-4 h-4" /> Location
                  </button>
                </div>
                <Button
                  size="sm"
                  disabled={(!newPost.trim() && !selectedImage) || createPost.isPending}
                  onClick={() => createPost.mutate()}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-display"
                >
                  {createPost.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <Send className="w-4 h-4 mr-1" />}
                  Post
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts */}
        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground font-body text-lg">No memories yet. Be the first to share!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post: any) => {
              const initials = post.profile?.full_name
                ? post.profile.full_name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
                : "??";
              return (
                <article key={post.id} className="glass-card rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between p-5 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                        {initials}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-foreground text-sm">{post.profile?.full_name || "Unknown"}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                          <span>{formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}</span>
                          {post.location && (
                            <>
                              <span>·</span>
                              <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{post.location}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {post.user_id === user?.id && (
                      <button onClick={() => deletePost.mutate(post.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {post.caption && (
                    <p className="px-5 pb-3 text-sm text-secondary-foreground font-body leading-relaxed">{post.caption}</p>
                  )}

                  {post.image_url && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={post.image_url} alt={post.caption} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}

                  <div className="flex items-center justify-around px-5 py-3 border-t border-border">
                    <button
                      onClick={() => toggleLike.mutate({ postId: post.id, liked: post.liked })}
                      className={`flex items-center gap-1.5 text-sm font-body transition-colors ${post.liked ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                    >
                      <Heart className={`w-4 h-4 ${post.liked ? "fill-primary" : ""}`} />
                      {post.likes_count}
                    </button>
                    <button
                      onClick={() => setExpandedComments((prev) => {
                        const next = new Set(prev);
                        next.has(post.id) ? next.delete(post.id) : next.add(post.id);
                        return next;
                      })}
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-body transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {post.comments?.length || 0}
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-body transition-colors">
                      <Share2 className="w-4 h-4" /> Share
                    </button>
                  </div>

                  {expandedComments.has(post.id) && (
                    <div className="px-5 py-3 border-t border-border space-y-3">
                      {post.comments?.map((c: any) => (
                        <div key={c.id} className="flex gap-2">
                          <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-foreground font-display font-bold text-[10px] shrink-0">
                            {c.profile?.full_name?.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2) || "??"}
                          </div>
                          <div className="bg-secondary rounded-xl px-3 py-2">
                            <span className="text-xs font-display font-semibold text-foreground">{c.profile?.full_name || "Unknown"}</span>
                            <p className="text-sm text-secondary-foreground font-body">{c.content}</p>
                          </div>
                        </div>
                      ))}
                      <div className="flex gap-2 mt-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-[10px] shrink-0">
                          {userInitials}
                        </div>
                        <input
                          placeholder="Write a comment..."
                          value={commentInputs[post.id] || ""}
                          onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && commentInputs[post.id]?.trim()) {
                              addComment.mutate({ postId: post.id, content: commentInputs[post.id] });
                              setCommentInputs((prev) => ({ ...prev, [post.id]: "" }));
                            }
                          }}
                          className="flex-1 bg-secondary rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground font-body border border-border outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Feed;

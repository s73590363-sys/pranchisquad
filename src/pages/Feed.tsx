import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageCircle, Share2, MapPin, Image, Video, Send, MoreHorizontal, Smile } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";

const reactions = ["❤️", "😂", "🔥", "🎉", "😢"];

const posts = [
  {
    id: 1,
    author: "Priya Kapoor",
    initials: "PR",
    color: "from-pink-500 to-primary",
    time: "2 hours ago",
    caption: "Remember this epic trip? Best days of our lives! 🏔️ #AlphaSquad #GoaTrip",
    image: memory2,
    location: "Goa, India",
    likes: 89,
    comments: [
      { author: "Rahul", text: "This was legendary! 🔥" },
      { author: "Sneha", text: "Take me back!! 😭" },
    ],
    reactionCounts: { "❤️": 45, "🔥": 23, "🎉": 12 },
    tags: ["Rahul", "Sneha", "Vikram"],
  },
  {
    id: 2,
    author: "Arjun Sharma",
    initials: "AR",
    color: "from-primary to-blue-500",
    time: "5 hours ago",
    caption: "Late night study sessions that turned into pizza parties 🍕 These moments > everything else",
    image: memory4,
    location: "Hostel Room 204",
    likes: 67,
    comments: [
      { author: "Dev", text: "The pizza was always cold 😂" },
    ],
    reactionCounts: { "😂": 34, "❤️": 22, "🎉": 8 },
    tags: ["Dev", "Kavya"],
  },
  {
    id: 3,
    author: "Sneha Patel",
    initials: "SN",
    color: "from-green-500 to-teal-500",
    time: "1 day ago",
    caption: "College fest 2023 was absolutely insane! 🎶 We danced like nobody was watching.",
    image: memory1,
    location: "College Campus",
    likes: 142,
    comments: [
      { author: "Ananya", text: "Best fest ever! 💃" },
      { author: "Rohan", text: "My ears are still ringing from the DJ 😄" },
      { author: "Priya", text: "Can we do this again please??" },
    ],
    reactionCounts: { "🔥": 56, "❤️": 48, "🎉": 30 },
    tags: ["Everyone"],
  },
  {
    id: 4,
    author: "Vikram Singh",
    initials: "VK",
    color: "from-primary to-purple-400",
    time: "2 days ago",
    caption: "Classroom memories hit different. Miss those days when the biggest worry was assignment deadlines 📚",
    image: memory3,
    likes: 56,
    comments: [],
    reactionCounts: { "❤️": 30, "😢": 18 },
    tags: [],
  },
  {
    id: 5,
    author: "Kavya Reddy",
    initials: "KV",
    color: "from-accent to-yellow-500",
    time: "3 days ago",
    caption: "Graduation day — the end of an era, the beginning of a legacy. We did it, Alpha Squad! 🎓✨",
    image: memory5,
    location: "Graduation Hall",
    likes: 234,
    comments: [
      { author: "Arjun", text: "Proud of all of us! 🎉" },
      { author: "Meera", text: "Crying while reading this 😭❤️" },
    ],
    reactionCounts: { "❤️": 98, "😢": 45, "🎉": 67 },
    tags: ["Alpha Squad"],
  },
];

const Feed = () => {
  const [newPost, setNewPost] = useState("");
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [expandedComments, setExpandedComments] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 pt-24 pb-16">
        <h1 className="font-display text-3xl font-bold text-foreground mb-8">Memories Feed</h1>

        {/* Create Post */}
        <div className="glass-card rounded-2xl p-5 mb-8">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-sm shrink-0">
              AR
            </div>
            <div className="flex-1">
              <Textarea
                placeholder="Share a memory with the squad..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body resize-none min-h-[80px]"
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                    <Image className="w-4 h-4" /> Photo
                  </button>
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                    <Video className="w-4 h-4" /> Video
                  </button>
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                    <MapPin className="w-4 h-4" /> Location
                  </button>
                </div>
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-display">
                  <Send className="w-4 h-4 mr-1" /> Post
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <article key={post.id} className="glass-card rounded-2xl overflow-hidden">
              {/* Post Header */}
              <div className="flex items-center justify-between p-5 pb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${post.color} flex items-center justify-center text-foreground font-display font-bold text-sm`}>
                    {post.initials}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">{post.author}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                      <span>{post.time}</span>
                      {post.location && (
                        <>
                          <span>·</span>
                          <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{post.location}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="w-5 h-5" /></button>
              </div>

              {/* Caption */}
              <p className="px-5 pb-3 text-sm text-secondary-foreground font-body leading-relaxed">
                {post.caption}
                {post.tags.length > 0 && (
                  <span className="text-primary"> — with {post.tags.join(", ")}</span>
                )}
              </p>

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={post.image} alt={post.caption} className="w-full h-full object-cover" />
              </div>

              {/* Reactions Bar */}
              <div className="px-5 py-2 flex items-center gap-1 border-b border-border">
                {Object.entries(post.reactionCounts).map(([emoji, count]) => (
                  <span key={emoji} className="glass-card rounded-full px-2 py-0.5 text-xs font-body cursor-pointer hover:scale-110 transition-transform">
                    {emoji} {count}
                  </span>
                ))}
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-around px-5 py-3 border-b border-border">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 text-sm font-body transition-colors ${likedPosts.has(post.id) ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                >
                  <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? "fill-primary" : ""}`} />
                  {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                </button>
                <button
                  onClick={() => setExpandedComments((prev) => {
                    const next = new Set(prev);
                    if (next.has(post.id)) next.delete(post.id);
                    else next.add(post.id);
                    return next;
                  })}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-body transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {post.comments.length}
                </button>
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-body transition-colors">
                  <Smile className="w-4 h-4" /> React
                </button>
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-body transition-colors">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>

              {/* Comments */}
              {expandedComments.has(post.id) && post.comments.length > 0 && (
                <div className="px-5 py-3 space-y-3">
                  {post.comments.map((c, i) => (
                    <div key={i} className="flex gap-2">
                      <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-foreground font-display font-bold text-[10px] shrink-0">
                        {c.author.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="bg-secondary rounded-xl px-3 py-2">
                        <span className="text-xs font-display font-semibold text-foreground">{c.author}</span>
                        <p className="text-sm text-secondary-foreground font-body">{c.text}</p>
                      </div>
                    </div>
                  ))}
                  {/* Comment input */}
                  <div className="flex gap-2 mt-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-[10px] shrink-0">
                      AR
                    </div>
                    <input
                      placeholder="Write a comment..."
                      className="flex-1 bg-secondary rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground font-body border border-border outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Feed;

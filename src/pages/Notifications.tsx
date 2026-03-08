import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Bell, Heart, Camera, MessageCircle, Calendar, Tag, UserPlus, Check, Trash2 } from "lucide-react";
import { useState } from "react";

interface Notification {
  id: number;
  type: "comment" | "tag" | "upload" | "event" | "chat" | "like" | "member";
  message: string;
  time: string;
  read: boolean;
  avatar: { initials: string; color: string };
}

const initialNotifications: Notification[] = [
  { id: 1, type: "comment", message: "Priya commented on your Goa Trip photo: \"This was the best day ever! 🏖️\"", time: "2 min ago", read: false, avatar: { initials: "PR", color: "from-pink-500 to-primary" } },
  { id: 2, type: "tag", message: "Rahul tagged you in a photo from College Fest 2023", time: "15 min ago", read: false, avatar: { initials: "RA", color: "from-accent to-orange-500" } },
  { id: 3, type: "upload", message: "Sneha uploaded 12 new photos to the Trips album", time: "1 hour ago", read: false, avatar: { initials: "SN", color: "from-green-500 to-teal-500" } },
  { id: 4, type: "event", message: "New event created: Alpha Squad Reunion 2025 — RSVP now!", time: "2 hours ago", read: true, avatar: { initials: "VK", color: "from-primary to-purple-400" } },
  { id: 5, type: "chat", message: "5 new messages in Alpha Squad Chat", time: "3 hours ago", read: true, avatar: { initials: "AS", color: "from-primary to-blue-500" } },
  { id: 6, type: "like", message: "Kavya and 14 others liked your Graduation Day post", time: "5 hours ago", read: true, avatar: { initials: "KV", color: "from-accent to-yellow-500" } },
  { id: 7, type: "member", message: "Meera joined Alpha Squad! Say hello 👋", time: "1 day ago", read: true, avatar: { initials: "ME", color: "from-pink-400 to-rose-500" } },
  { id: 8, type: "comment", message: "Dev replied to your comment: \"Haha, that was hilarious! 😂\"", time: "1 day ago", read: true, avatar: { initials: "DV", color: "from-blue-500 to-cyan-500" } },
];

const iconMap = {
  comment: MessageCircle,
  tag: Tag,
  upload: Camera,
  event: Calendar,
  chat: MessageCircle,
  like: Heart,
  member: UserPlus,
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 pt-24 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-foreground" />
            <h1 className="font-display text-3xl font-bold text-foreground">Notifications</h1>
            {unreadCount > 0 && (
              <span className="bg-primary text-primary-foreground rounded-full px-2.5 py-0.5 text-xs font-display font-bold">
                {unreadCount}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-sm text-primary font-body hover:underline flex items-center gap-1">
              <Check className="w-4 h-4" /> Mark all read
            </button>
          )}
        </div>

        <div className="space-y-2">
          {notifications.map((n) => {
            const Icon = iconMap[n.type];
            return (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`glass-card rounded-xl p-4 flex items-start gap-4 cursor-pointer transition-all hover:bg-secondary/30 ${!n.read ? "border-l-2 border-l-primary" : ""}`}
              >
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${n.avatar.color} flex items-center justify-center text-foreground font-display font-bold text-xs shrink-0`}>
                  {n.avatar.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-body leading-relaxed ${!n.read ? "text-foreground" : "text-muted-foreground"}`}>
                    {n.message}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Icon className="w-3 h-3 text-primary" />
                    <span className="text-xs text-muted-foreground font-body">{n.time}</span>
                  </div>
                </div>
                <button onClick={(e) => { e.stopPropagation(); removeNotification(n.id); }} className="text-muted-foreground/50 hover:text-foreground shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {notifications.length === 0 && (
          <div className="text-center py-20 glass-card rounded-2xl">
            <Bell className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-display text-foreground">All caught up!</p>
            <p className="text-sm text-muted-foreground font-body mt-1">No new notifications.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Notifications;

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Send, Smile, Image, Search, Phone, Video, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Message {
  id: number;
  author: string;
  initials: string;
  color: string;
  text: string;
  time: string;
  isMe?: boolean;
  image?: string;
  reactions?: string[];
}

const chatMessages: Message[] = [
  { id: 1, author: "Priya", initials: "PR", color: "from-pink-500 to-primary", text: "Hey squad! Anyone up for a reunion this weekend? 🎉", time: "10:30 AM" },
  { id: 2, author: "Rahul", initials: "RA", color: "from-accent to-orange-500", text: "I'm in! Let's do it! Where are we meeting?", time: "10:32 AM" },
  { id: 3, author: "Sneha", initials: "SN", color: "from-green-500 to-teal-500", text: "YES! I was just thinking about this. Our old café?", time: "10:33 AM", reactions: ["❤️", "🔥"] },
  { id: 4, author: "You", initials: "AR", color: "from-primary to-blue-500", text: "Count me in! Our café sounds perfect 😊", time: "10:35 AM", isMe: true },
  { id: 5, author: "Vikram", initials: "VK", color: "from-primary to-purple-400", text: "Let's make it Saturday evening. I'll book a table!", time: "10:38 AM" },
  { id: 6, author: "Kavya", initials: "KV", color: "from-accent to-yellow-500", text: "Saturday works! I'll bring the old photo album 📸", time: "10:40 AM", reactions: ["❤️", "😂", "🎉"] },
  { id: 7, author: "Dev", initials: "DV", color: "from-blue-500 to-cyan-500", text: "This is going to be epic. Alpha Squad reunion! 💪", time: "10:42 AM" },
  { id: 8, author: "Priya", initials: "PR", color: "from-pink-500 to-primary", text: "I'll create an event page so everyone can RSVP. Also, should we do a surprise for Rohan's birthday? 🎂", time: "10:45 AM" },
  { id: 9, author: "You", initials: "AR", color: "from-primary to-blue-500", text: "Great idea! Let's plan it in the secret group chat 😄", time: "10:47 AM", isMe: true },
];

const onlineMembers = [
  { name: "Priya", initials: "PR", color: "from-pink-500 to-primary", online: true },
  { name: "Rahul", initials: "RA", color: "from-accent to-orange-500", online: true },
  { name: "Sneha", initials: "SN", color: "from-green-500 to-teal-500", online: true },
  { name: "Vikram", initials: "VK", color: "from-primary to-purple-400", online: false },
  { name: "Dev", initials: "DV", color: "from-blue-500 to-cyan-500", online: true },
  { name: "Kavya", initials: "KV", color: "from-accent to-yellow-500", online: false },
  { name: "Ananya", initials: "AN", color: "from-rose-500 to-pink-500", online: false },
  { name: "Rohan", initials: "RO", color: "from-indigo-500 to-primary", online: true },
];

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, {
      id: messages.length + 1,
      author: "You",
      initials: "AR",
      color: "from-primary to-blue-500",
      text: message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isMe: true,
    }]);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 flex pt-16 max-w-6xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-72 border-r border-border p-4 gap-4">
          <h2 className="font-display text-lg font-bold text-foreground">Squad Members</h2>
          <div className="space-y-2">
            {onlineMembers.map((m) => (
              <div key={m.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary cursor-pointer transition-colors">
                <div className="relative">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-foreground font-display font-bold text-xs`}>
                    {m.initials}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${m.online ? "bg-green-500" : "bg-muted-foreground/30"}`} />
                </div>
                <div>
                  <p className="text-sm font-body text-foreground">{m.name}</p>
                  <p className="text-xs text-muted-foreground font-body">{m.online ? "Online" : "Offline"}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="glass-card px-5 py-3 flex items-center justify-between border-b border-border">
            <div>
              <h3 className="font-display font-semibold text-foreground">Alpha Squad Chat</h3>
              <p className="text-xs text-muted-foreground font-body">{onlineMembers.filter((m) => m.online).length} members online</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setShowSearch(!showSearch)} className="text-muted-foreground hover:text-foreground"><Search className="w-5 h-5" /></button>
              <button className="text-muted-foreground hover:text-foreground"><Phone className="w-5 h-5" /></button>
              <button className="text-muted-foreground hover:text-foreground"><Video className="w-5 h-5" /></button>
              <button className="text-muted-foreground hover:text-foreground"><MoreVertical className="w-5 h-5" /></button>
            </div>
          </div>

          {showSearch && (
            <div className="px-4 py-2 border-b border-border">
              <Input
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body"
              />
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages
              .filter((m) => !searchQuery || m.text.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.isMe ? "flex-row-reverse" : ""}`}>
                  {!msg.isMe && (
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${msg.color} flex items-center justify-center text-foreground font-display font-bold text-[10px] shrink-0`}>
                      {msg.initials}
                    </div>
                  )}
                  <div className={`max-w-[70%] ${msg.isMe ? "items-end" : "items-start"}`}>
                    {!msg.isMe && <p className="text-xs text-muted-foreground font-body mb-1">{msg.author}</p>}
                    <div className={`rounded-2xl px-4 py-2.5 ${msg.isMe ? "bg-primary text-primary-foreground rounded-br-md" : "glass-card rounded-bl-md text-foreground"}`}>
                      <p className="text-sm font-body">{msg.text}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-muted-foreground font-body">{msg.time}</span>
                      {msg.reactions && (
                        <div className="flex gap-0.5">
                          {msg.reactions.map((r, i) => (
                            <span key={i} className="text-xs cursor-pointer hover:scale-125 transition-transform">{r}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <button className="text-muted-foreground hover:text-foreground"><Smile className="w-5 h-5" /></button>
              <button className="text-muted-foreground hover:text-foreground"><Image className="w-5 h-5" /></button>
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-secondary rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground font-body border border-border outline-none focus:ring-1 focus:ring-primary"
              />
              <button onClick={sendMessage} className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;

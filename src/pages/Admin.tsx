import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Camera, Calendar, Shield, Trash2, Megaphone, BarChart3, UserCheck, UserX, Flag, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const pendingMembers = [
  { name: "Aisha Khan", email: "aisha@email.com", initials: "AK", color: "from-teal-500 to-green-500", batchYear: 2024 },
  { name: "Siddharth Rao", email: "sid@email.com", initials: "SR", color: "from-orange-500 to-red-500", batchYear: 2023 },
];

const reportedContent = [
  { id: 1, reporter: "Sneha", reason: "Inappropriate caption", post: "Random party post", status: "pending" },
  { id: 2, reporter: "Kavya", reason: "Wrong person tagged", post: "College fest photo", status: "pending" },
];

const stats = [
  { label: "Total Members", value: "24", icon: Users, change: "+2 this month" },
  { label: "Total Memories", value: "1,247", icon: Camera, change: "+56 this week" },
  { label: "Active Events", value: "4", icon: Calendar, change: "2 upcoming" },
  { label: "Reports", value: "2", icon: Flag, change: "Pending review" },
];

const Admin = () => {
  const [announcement, setAnnouncement] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "members" | "reports" | "announce">("overview");

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: BarChart3 },
    { id: "members" as const, label: "Members", icon: Users },
    { id: "reports" as const, label: "Reports", icon: Flag },
    { id: "announce" as const, label: "Announce", icon: Megaphone },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 pt-24 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-6 h-6 text-accent" />
          <h1 className="font-display text-3xl font-bold text-foreground">Admin Dashboard</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-body transition-all whitespace-nowrap ${
                activeTab === tab.id ? "bg-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-5">
                  <stat.icon className="w-5 h-5 text-primary mb-2" />
                  <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground font-body">{stat.label}</p>
                  <p className="text-xs text-accent font-body mt-1">{stat.change}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <button className="glass-card rounded-xl p-4 hover-lift text-left">
                <UserCheck className="w-5 h-5 text-green-500 mb-2" />
                <p className="font-display font-semibold text-foreground text-sm">Approve Members</p>
                <p className="text-xs text-muted-foreground font-body">{pendingMembers.length} pending</p>
              </button>
              <button className="glass-card rounded-xl p-4 hover-lift text-left">
                <Flag className="w-5 h-5 text-destructive mb-2" />
                <p className="font-display font-semibold text-foreground text-sm">Review Reports</p>
                <p className="text-xs text-muted-foreground font-body">{reportedContent.length} pending</p>
              </button>
              <button className="glass-card rounded-xl p-4 hover-lift text-left">
                <Megaphone className="w-5 h-5 text-accent mb-2" />
                <p className="font-display font-semibold text-foreground text-sm">Send Announcement</p>
                <p className="text-xs text-muted-foreground font-body">Broadcast to all</p>
              </button>
            </div>
          </div>
        )}

        {/* Members */}
        {activeTab === "members" && (
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Pending Approvals</h3>
            <div className="space-y-3 mb-8">
              {pendingMembers.map((m) => (
                <div key={m.email} className="glass-card rounded-xl p-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-foreground font-display font-bold text-sm`}>
                    {m.initials}
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-semibold text-foreground text-sm">{m.name}</p>
                    <p className="text-xs text-muted-foreground font-body">{m.email} · Batch {m.batchYear}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-xs">
                      <UserCheck className="w-3 h-3 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-destructive hover:bg-destructive/10 font-body text-xs">
                      <UserX className="w-3 h-3 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-display text-lg font-semibold text-foreground mb-4">All Members (24)</h3>
            <p className="text-sm text-muted-foreground font-body">Member management list would appear here with search, filter, and ban options.</p>
          </div>
        )}

        {/* Reports */}
        {activeTab === "reports" && (
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Reported Content</h3>
            <div className="space-y-3">
              {reportedContent.map((r) => (
                <div key={r.id} className="glass-card rounded-xl p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display font-semibold text-foreground text-sm">Report #{r.id}</p>
                      <p className="text-sm text-muted-foreground font-body mt-1">
                        <span className="text-foreground">{r.reporter}</span> reported: "{r.reason}"
                      </p>
                      <p className="text-xs text-muted-foreground font-body mt-1">Post: {r.post}</p>
                    </div>
                    <span className="glass-card rounded-full px-3 py-1 text-xs font-body text-accent">Pending</span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary font-body text-xs">
                      <Eye className="w-3 h-3 mr-1" /> View Post
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-destructive hover:bg-destructive/10 font-body text-xs">
                      <Trash2 className="w-3 h-3 mr-1" /> Remove
                    </Button>
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-xs">
                      Dismiss
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Announce */}
        {activeTab === "announce" && (
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Send Announcement</h3>
            <div className="glass-card rounded-xl p-6">
              <Textarea
                placeholder="Write your announcement to the squad..."
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body resize-none min-h-[120px]"
              />
              <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 font-display">
                <Megaphone className="w-4 h-4 mr-2" /> Send to All Members
              </Button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Admin;

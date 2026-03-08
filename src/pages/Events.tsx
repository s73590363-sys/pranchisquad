import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Clock, Check, Plus, Camera } from "lucide-react";

const events = [
  {
    title: "Alpha Squad Reunion 2025",
    date: "March 15, 2025",
    time: "6:00 PM",
    location: "Our College Café, Mumbai",
    description: "It's been a year! Let's get the whole squad together for an epic reunion night.",
    attendees: 18,
    total: 24,
    daysUntil: 7,
    color: "from-primary to-blue-500",
    emoji: "🎉",
  },
  {
    title: "Goa Trip 2.0",
    date: "April 20-23, 2025",
    time: "All Day",
    location: "Goa, India",
    description: "Because one Goa trip was never enough. Beach, sunsets, and squad vibes!",
    attendees: 14,
    total: 24,
    daysUntil: 43,
    color: "from-accent to-orange-500",
    emoji: "🏖️",
  },
  {
    title: "Rohan's Birthday Surprise",
    date: "March 28, 2025",
    time: "8:00 PM",
    location: "TBD (Secret!)",
    description: "Let's give Rohan the best birthday he's ever had! 🤫",
    attendees: 10,
    total: 23,
    daysUntil: 20,
    color: "from-pink-500 to-primary",
    emoji: "🎂",
  },
  {
    title: "College Campus Visit",
    date: "May 5, 2025",
    time: "10:00 AM",
    location: "Our College Campus",
    description: "Walk the halls one more time. Visit our favorite spots and relive the magic.",
    attendees: 20,
    total: 24,
    daysUntil: 58,
    color: "from-green-500 to-teal-500",
    emoji: "🎓",
  },
];

const Events = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Events & Reunions</h1>
            <p className="text-muted-foreground font-body mt-1">Plan the next squad adventure.</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-display">
            <Plus className="w-4 h-4 mr-1" /> Create Event
          </Button>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.title} className="glass-card rounded-2xl overflow-hidden hover-lift">
              <div className="flex flex-col sm:flex-row">
                {/* Left - countdown */}
                <div className={`bg-gradient-to-br ${event.color} p-6 sm:w-48 flex flex-col items-center justify-center text-center`}>
                  <span className="text-4xl mb-2">{event.emoji}</span>
                  <p className="text-3xl font-display font-bold text-primary-foreground">{event.daysUntil}</p>
                  <p className="text-xs text-primary-foreground/80 font-body">days to go</p>
                </div>

                {/* Right - details */}
                <div className="flex-1 p-6">
                  <h3 className="font-display text-xl font-bold text-foreground">{event.title}</h3>
                  <p className="text-sm text-muted-foreground font-body mt-1">{event.description}</p>

                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground font-body">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-primary" /> {event.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-primary" /> {event.time}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-primary" /> {event.location}</span>
                  </div>

                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-accent" />
                      <span className="text-sm font-body text-foreground">{event.attendees}/{event.total} attending</span>
                      {/* Progress bar */}
                      <div className="w-20 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${(event.attendees / event.total) * 100}%` }} />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary font-body text-xs">
                        <Camera className="w-3 h-3 mr-1" /> Album
                      </Button>
                      <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-xs">
                        <Check className="w-3 h-3 mr-1" /> RSVP
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Events;

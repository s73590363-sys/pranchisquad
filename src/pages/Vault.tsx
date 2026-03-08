import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Search, Calendar, MapPin, User, Tag, Camera, Filter } from "lucide-react";
import { useState } from "react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";

const vaultItems = [
  { image: memory1, title: "College Fest 2023", date: "Feb 2023", location: "Campus", people: ["Priya", "Sneha", "Rahul"], event: "Fest", tags: ["dance", "music", "fun"] },
  { image: memory2, title: "Goa Trip Sunset", date: "Jan 2022", location: "Goa", people: ["Arjun", "Vikram", "Kavya"], event: "Trip", tags: ["beach", "sunset", "adventure"] },
  { image: memory3, title: "Classroom Candid", date: "Mar 2022", location: "Classroom", people: ["Dev", "Ananya"], event: "Daily Life", tags: ["candid", "classroom", "laughs"] },
  { image: memory4, title: "Midnight Pizza", date: "Nov 2021", location: "Hostel", people: ["Everyone"], event: "Hostel Life", tags: ["pizza", "night", "hostel"] },
  { image: memory5, title: "Graduation Day", date: "May 2024", location: "Auditorium", people: ["Alpha Squad"], event: "Graduation", tags: ["graduation", "farewell", "emotional"] },
  { image: memory6, title: "Sports Day Win", date: "Mar 2022", location: "Sports Ground", people: ["Vikram", "Rahul", "Arjun"], event: "Sports", tags: ["cricket", "victory", "sports"] },
];

const filterOptions = {
  events: ["All", "Fest", "Trip", "Daily Life", "Hostel Life", "Graduation", "Sports"],
  years: ["All", "2021", "2022", "2023", "2024"],
};

const Vault = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");

  const filtered = vaultItems.filter((item) => {
    const matchesSearch = !searchQuery || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.people.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesEvent = selectedEvent === "All" || item.event === selectedEvent;
    const matchesYear = selectedYear === "All" || item.date.includes(selectedYear);
    return matchesSearch && matchesEvent && matchesYear;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">Memory Vault</h1>
          <p className="text-muted-foreground font-body mt-3">Smart archive — find any memory instantly.</p>
        </div>

        {/* Search */}
        <div className="glass-card rounded-xl p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, event, tag, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-6 mb-8">
          <div>
            <p className="text-xs text-muted-foreground font-body mb-2 flex items-center gap-1"><Filter className="w-3 h-3" /> Event</p>
            <div className="flex flex-wrap gap-2">
              {filterOptions.events.map((e) => (
                <button
                  key={e}
                  onClick={() => setSelectedEvent(e)}
                  className={`rounded-full px-3 py-1 text-xs font-body transition-all ${selectedEvent === e ? "bg-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-body mb-2 flex items-center gap-1"><Calendar className="w-3 h-3" /> Year</p>
            <div className="flex flex-wrap gap-2">
              {filterOptions.years.map((y) => (
                <button
                  key={y}
                  onClick={() => setSelectedYear(y)}
                  className={`rounded-full px-3 py-1 text-xs font-body transition-all ${selectedYear === y ? "bg-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <p className="text-sm text-muted-foreground font-body mb-4">{filtered.length} memories found</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((item, i) => (
            <div key={i} className="glass-card rounded-xl overflow-hidden hover-lift group cursor-pointer">
              <div className="relative aspect-square">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold text-foreground text-sm">{item.title}</h3>
                <div className="flex flex-wrap gap-2 mt-2 text-[10px] text-muted-foreground font-body">
                  <span className="flex items-center gap-0.5"><Calendar className="w-3 h-3" /> {item.date}</span>
                  <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" /> {item.location}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-[10px] text-primary font-body">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 glass-card rounded-2xl">
            <Camera className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-display text-foreground">No memories match your search.</p>
            <p className="text-sm text-muted-foreground font-body mt-1">Try different keywords or filters.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Vault;

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";
import { Camera, Heart } from "lucide-react";

const timelineData = [
  {
    year: 2021,
    title: "The Beginning",
    subtitle: "First day in college — strangers who became family",
    events: [
      { title: "Freshers' Day", description: "The day Alpha Squad was born. We didn't know it yet, but this was the start of something legendary.", image: memory3, date: "Aug 15" },
      { title: "First Hostel Night", description: "Stayed up till 4 AM talking about life. Pizza boxes everywhere.", image: memory4, date: "Aug 20" },
    ],
  },
  {
    year: 2022,
    title: "Adventures Begin",
    subtitle: "The year we discovered we were unstoppable together",
    events: [
      { title: "Goa Trip", description: "Our first squad trip! Sunsets, beaches, and memories that'll last forever.", image: memory2, date: "Jan 10" },
      { title: "Sports Day Victory", description: "Alpha Squad dominated the football tournament. Legends in the making.", image: memory6, date: "Mar 5" },
    ],
  },
  {
    year: 2023,
    title: "Peak College Life",
    subtitle: "The year we peaked — fests, trips, and unforgettable nights",
    events: [
      { title: "College Fest 2023", description: "We danced, we sang, we made memories. The fest that defined our college years.", image: memory1, date: "Feb 20" },
      { title: "Mountain Trek", description: "Conquered a 4,000m peak together. Nothing bonds like shared adventure.", image: memory2, date: "Oct 15" },
    ],
  },
  {
    year: 2024,
    title: "The Farewell",
    subtitle: "Endings that feel like beginnings — Alpha Squad forever",
    events: [
      { title: "Last Day of College", description: "Tears, hugs, promises. The campus never felt so big and so small at once.", image: memory3, date: "Apr 28" },
      { title: "Graduation Day", description: "Caps in the air, hearts full. We did it, Alpha Squad! 🎓", image: memory5, date: "May 15" },
    ],
  },
];

const Timeline = () => {
  const [activeYear, setActiveYear] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">Memory Timeline</h1>
          <p className="text-muted-foreground font-body mt-3">Walk through our college journey, one year at a time.</p>
        </div>

        {/* Year selector */}
        <div className="flex justify-center gap-3 mb-16">
          {timelineData.map((item) => (
            <button
              key={item.year}
              onClick={() => setActiveYear(activeYear === item.year ? null : item.year)}
              className={`glass-card rounded-xl px-5 py-3 font-display font-bold text-lg transition-all hover-lift ${
                activeYear === item.year ? "ring-2 ring-primary text-primary" : "text-foreground"
              }`}
            >
              {item.year}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-16">
            {(activeYear ? timelineData.filter((t) => t.year === activeYear) : timelineData).map((yearData, yearIdx) => (
              <div key={yearData.year}>
                {/* Year marker */}
                <div className="relative flex items-center justify-start md:justify-center mb-8">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm z-10 ring-4 ring-background">
                    {yearData.year.toString().slice(2)}
                  </div>
                  <div className="ml-4 md:absolute md:left-[calc(50%+2rem)]">
                    <h3 className="font-display text-xl font-bold text-foreground">{yearData.title}</h3>
                    <p className="text-sm text-muted-foreground font-body">{yearData.subtitle}</p>
                  </div>
                </div>

                {/* Events */}
                <div className="space-y-8">
                  {yearData.events.map((event, eventIdx) => {
                    const isLeft = eventIdx % 2 === 0;
                    return (
                      <div key={event.title} className={`relative flex items-start gap-6 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}>
                        {/* Dot */}
                        <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-accent z-10 -translate-x-1/2 mt-2 ring-4 ring-background" />

                        {/* Spacer for mobile */}
                        <div className="w-12 shrink-0 md:hidden" />

                        {/* Card */}
                        <div className={`glass-card rounded-2xl overflow-hidden flex-1 hover-lift md:max-w-[calc(50%-3rem)] ${isLeft ? "md:mr-auto md:pr-0" : "md:ml-auto md:pl-0"}`}>
                          <div className="relative aspect-video overflow-hidden">
                            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                            <div className="absolute top-3 left-3 glass-card rounded-full px-3 py-1 text-xs font-body text-foreground">
                              {event.date}
                            </div>
                          </div>
                          <div className="p-5">
                            <h4 className="font-display font-semibold text-foreground text-lg">{event.title}</h4>
                            <p className="text-sm text-muted-foreground font-body mt-1 leading-relaxed">{event.description}</p>
                            <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Camera className="w-3 h-3" /> 24 photos</span>
                              <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-primary" /> 89</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Timeline;

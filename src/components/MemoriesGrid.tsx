import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";
import { Heart, MessageCircle } from "lucide-react";

const memories = [
  { src: memory1, title: "College Fest 2023", likes: 142, comments: 28, span: "col-span-2 row-span-2" },
  { src: memory2, title: "Goa Trip", likes: 98, comments: 15, span: "" },
  { src: memory3, title: "Classroom Vibes", likes: 67, comments: 12, span: "" },
  { src: memory4, title: "Late Night Pizza", likes: 89, comments: 22, span: "col-span-2" },
  { src: memory5, title: "Graduation Day", likes: 234, comments: 56, span: "" },
  { src: memory6, title: "Sports Day", likes: 76, comments: 9, span: "" },
];

const MemoriesGrid = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-body text-sm font-medium tracking-widest uppercase">Latest Uploads</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-foreground">
            Fresh Memories
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {memories.map((memory) => (
            <div
              key={memory.title}
              className={`memory-grid-item group relative ${memory.span}`}
            >
              <img
                src={memory.src}
                alt={memory.title}
                className="w-full h-full object-cover transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h4 className="font-display font-semibold text-foreground text-sm md:text-base">{memory.title}</h4>
                <div className="flex gap-4 mt-2 text-muted-foreground text-xs">
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-primary" />{memory.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{memory.comments}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoriesGrid;

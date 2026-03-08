import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Download, Heart, Tag } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";

const albums = [
  {
    name: "College Fest",
    emoji: "🎉",
    images: [memory1, memory5],
    count: 48,
  },
  {
    name: "Trips",
    emoji: "🏔️",
    images: [memory2],
    count: 92,
  },
  {
    name: "Classroom Memories",
    emoji: "📚",
    images: [memory3],
    count: 35,
  },
  {
    name: "Random Fun",
    emoji: "😂",
    images: [memory4, memory6],
    count: 67,
  },
  {
    name: "Graduation",
    emoji: "🎓",
    images: [memory5],
    count: 24,
  },
  {
    name: "Sports Day",
    emoji: "⚽",
    images: [memory6],
    count: 31,
  },
];

const allImages = [memory1, memory2, memory3, memory4, memory5, memory6, memory1, memory2, memory3];

const Gallery = () => {
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const displayImages = selectedAlbum
    ? albums.find((a) => a.name === selectedAlbum)?.images || []
    : allImages;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">Smart Gallery</h1>
        <p className="text-muted-foreground font-body mb-8">All our memories, beautifully organized.</p>

        {/* Albums */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {albums.map((album) => (
            <button
              key={album.name}
              onClick={() => setSelectedAlbum(selectedAlbum === album.name ? null : album.name)}
              className={`glass-card rounded-xl p-4 text-center hover-lift cursor-pointer transition-all ${
                selectedAlbum === album.name ? "ring-2 ring-primary" : ""
              }`}
            >
              <span className="text-3xl">{album.emoji}</span>
              <p className="font-display font-semibold text-foreground text-sm mt-2">{album.name}</p>
              <p className="text-xs text-muted-foreground font-body">{album.count} photos</p>
            </button>
          ))}
        </div>

        {selectedAlbum && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold text-foreground">
              {albums.find((a) => a.name === selectedAlbum)?.emoji} {selectedAlbum}
            </h2>
            <button onClick={() => setSelectedAlbum(null)} className="text-sm text-primary font-body hover:underline">
              Show All
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {displayImages.map((img, i) => (
            <div
              key={i}
              className="memory-grid-item group relative aspect-square cursor-pointer"
              onClick={() => setLightbox(i)}
            >
              <img src={img} alt={`Memory ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700" />
              <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex gap-3">
                  <Heart className="w-5 h-5 text-foreground" />
                  <Tag className="w-5 h-5 text-foreground" />
                  <Download className="w-5 h-5 text-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-foreground hover:text-primary z-10" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground hover:text-primary z-10"
            onClick={(e) => { e.stopPropagation(); setLightbox(Math.max(0, lightbox - 1)); }}
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground hover:text-primary z-10"
            onClick={(e) => { e.stopPropagation(); setLightbox(Math.min(displayImages.length - 1, lightbox + 1)); }}
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          <img
            src={displayImages[lightbox]}
            alt="Full view"
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
            <button className="glass-card rounded-lg px-4 py-2 text-sm text-foreground font-body flex items-center gap-2 hover:bg-secondary/50">
              <Download className="w-4 h-4" /> Download
            </button>
            <button className="glass-card rounded-lg px-4 py-2 text-sm text-foreground font-body flex items-center gap-2 hover:bg-secondary/50">
              <Tag className="w-4 h-4" /> Tag People
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;

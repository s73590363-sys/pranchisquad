import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Download, Heart, ImageOff, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";

const Gallery = () => {
  const { user } = useAuth();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const { data: images = [], isLoading } = useQuery({
    queryKey: ["gallery-images"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("id, caption, image_url, likes_count, location, created_at")
        .not("image_url", "is", null)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">Gallery</h1>
        <p className="text-muted-foreground font-body mb-8">All our memories, uploaded by the squad.</p>

        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : images.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-2xl">
            <ImageOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-display text-lg">No photos uploaded yet.</p>
            <p className="text-muted-foreground font-body text-sm mt-1">Head to the Feed and share some memories with photos!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div
                key={img.id}
                className="memory-grid-item group relative aspect-square cursor-pointer"
                onClick={() => setLightbox(i)}
              >
                <img src={img.image_url!} alt={img.caption || `Memory ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <p className="text-foreground font-display text-sm font-semibold line-clamp-2">{img.caption || "Untitled"}</p>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Heart className="w-3 h-3 text-primary" /> {img.likes_count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && images[lightbox] && (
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
            onClick={(e) => { e.stopPropagation(); setLightbox(Math.min(images.length - 1, lightbox + 1)); }}
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          <img
            src={images[lightbox].image_url!}
            alt={images[lightbox].caption || "Full view"}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <p className="text-foreground font-display text-sm text-center">{images[lightbox].caption || "Untitled Memory"}</p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;

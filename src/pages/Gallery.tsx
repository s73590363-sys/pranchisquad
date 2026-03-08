import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Heart, ImageOff, Loader2 } from "lucide-react";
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

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-12">
          <h1 className="font-display text-4xl font-bold text-foreground tracking-tight">Gallery</h1>
          <p className="text-muted-foreground font-body mt-2">All our memories, uploaded by the squad.</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-24 border border-border rounded-xl bg-card">
            <ImageOff className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-display text-lg font-medium">No photos uploaded yet.</p>
            <p className="text-muted-foreground font-body text-sm mt-1">Share some memories to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
            {images.map((img, i) => (
              <div
                key={img.id}
                className="group relative aspect-square cursor-pointer overflow-hidden"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={img.image_url!}
                  alt={img.caption || `Memory ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100">
                  <p className="text-background font-display text-sm font-medium line-clamp-2">{img.caption || "Untitled"}</p>
                  <span className="flex items-center gap-1 text-xs text-background/70 mt-1">
                    <Heart className="w-3 h-3" /> {img.likes_count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && images[lightbox] && (
        <div className="fixed inset-0 z-50 bg-background/98 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors z-10" onClick={() => setLightbox(null)}>
            <X className="w-6 h-6" />
          </button>
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); setLightbox(Math.max(0, lightbox - 1)); }}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); setLightbox(Math.min(images.length - 1, lightbox + 1)); }}
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <img
            src={images[lightbox].image_url!}
            alt={images[lightbox].caption || "Full view"}
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <p className="text-foreground font-display text-sm text-center">{images[lightbox].caption || "Untitled Memory"}</p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;

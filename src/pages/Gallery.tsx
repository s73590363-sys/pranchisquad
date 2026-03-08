import { useState, useRef, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Heart, Loader2, Upload, Plus, Play, Pause, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const SLIDESHOW_INTERVAL = 4000;

const Gallery = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [slideshow, setSlideshow] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const slideshowRef = useRef<ReturnType<typeof setInterval> | null>(null);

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

  // Slideshow logic
  const nextSlide = useCallback(() => {
    setLightbox((prev) => {
      if (prev === null) return 0;
      return prev >= images.length - 1 ? 0 : prev + 1;
    });
  }, [images.length]);

  useEffect(() => {
    if (slideshow && lightbox !== null) {
      slideshowRef.current = setInterval(nextSlide, SLIDESHOW_INTERVAL);
    }
    return () => {
      if (slideshowRef.current) clearInterval(slideshowRef.current);
    };
  }, [slideshow, lightbox, nextSlide]);

  const startSlideshow = () => {
    setLightbox(0);
    setSlideshow(true);
  };

  const stopSlideshow = () => {
    setSlideshow(false);
    if (slideshowRef.current) clearInterval(slideshowRef.current);
  };

  const closeLightbox = () => {
    setLightbox(null);
    stopSlideshow();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !user) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const ext = file.name.split(".").pop();
        const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        // Upload at full original quality (no compression)
        const { error: uploadError } = await supabase.storage
          .from("post-images")
          .upload(path, file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("post-images")
          .getPublicUrl(path);

        const { error: postError } = await supabase.from("posts").insert({
          user_id: user.id,
          image_url: urlData.publicUrl,
          caption: file.name.replace(/\.[^/.]+$/, ""),
        });

        if (postError) throw postError;
      }

      toast({ title: "Photos uploaded in full quality!" });
      queryClient.invalidateQueries({ queryKey: ["gallery-images"] });
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Album
            </h1>
            <p className="text-muted-foreground font-body mt-2 text-sm">
              {images.length} {images.length === 1 ? "memory" : "memories"} captured in full quality
            </p>
          </div>
          <div className="flex items-center gap-3">
            {images.length > 1 && (
              <Button
                onClick={startSlideshow}
                variant="outline"
                className="border-border text-foreground hover:bg-accent font-display gap-2"
              >
                <Play className="w-4 h-4" />
                Slideshow
              </Button>
            )}
            {user?.email === "dineshkumar2729305@gmail.com" && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleUpload}
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="bg-foreground text-background hover:bg-foreground/90 font-display gap-2"
                >
                  {uploading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</>
                  ) : (
                    <><Plus className="w-4 h-4" /> Upload</>
                  )}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Gallery Grid - Album Style */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : images.length === 0 ? (
          <div
            className="text-center py-24 border border-dashed border-border rounded-2xl bg-card cursor-pointer hover:border-muted-foreground/30 transition-colors"
            onClick={() => user?.email === "dineshkumar2729305@gmail.com" && fileInputRef.current?.click()}
          >
            <ImageIcon className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
            <p className="text-foreground font-display text-lg font-medium">No memories yet</p>
            <p className="text-muted-foreground font-body text-sm mt-1">The album is empty</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
            {images.map((img, i) => (
              <div
                key={img.id}
                className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-sm bg-card"
                onClick={() => { setLightbox(i); setSlideshow(false); }}
              >
                <img
                  src={img.image_url!}
                  alt={img.caption || `Memory ${i + 1}`}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2">
                    <p className="text-foreground font-display text-xs font-semibold line-clamp-1">
                      {img.caption || "Untitled"}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Heart className="w-2.5 h-2.5" /> {img.likes_count}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {new Date(img.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Slideshow */}
      {lightbox !== null && images[lightbox] && (
        <div
          className="fixed inset-0 z-50 bg-background flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 z-20">
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground font-body text-xs">
                {lightbox + 1} / {images.length}
              </span>
              {slideshow && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" />
                  Slideshow
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {slideshow ? (
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors p-2"
                  onClick={(e) => { e.stopPropagation(); stopSlideshow(); }}
                >
                  <Pause className="w-5 h-5" />
                </button>
              ) : images.length > 1 ? (
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors p-2"
                  onClick={(e) => { e.stopPropagation(); setSlideshow(true); }}
                >
                  <Play className="w-5 h-5" />
                </button>
              ) : null}
              <button
                className="text-muted-foreground hover:text-foreground transition-colors p-2"
                onClick={closeLightbox}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Nav arrows */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10 p-2"
            onClick={(e) => { e.stopPropagation(); stopSlideshow(); setLightbox(Math.max(0, lightbox - 1)); }}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10 p-2"
            onClick={(e) => { e.stopPropagation(); stopSlideshow(); setLightbox(Math.min(images.length - 1, lightbox + 1)); }}
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Image - full quality render */}
          <img
            src={images[lightbox].image_url!}
            alt={images[lightbox].caption || "Full view"}
            className="max-w-[92vw] max-h-[80vh] object-contain transition-opacity duration-500"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Bottom caption */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <p className="text-foreground font-display text-sm font-medium">
              {images[lightbox].caption || "Untitled Memory"}
            </p>
            <p className="text-muted-foreground font-body text-xs mt-1">
              {new Date(images[lightbox].created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          {/* Progress bar for slideshow */}
          {slideshow && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
              <div
                className="h-full bg-foreground/60 animate-slideshow-progress"
                key={lightbox}
              />
            </div>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;

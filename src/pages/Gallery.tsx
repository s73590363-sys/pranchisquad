import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Heart, ImageOff, Loader2, Upload, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const Gallery = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !user) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const ext = file.name.split(".").pop();
        const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("post-images")
          .upload(path, file);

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

      toast({ title: "Photos uploaded successfully!" });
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

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold text-foreground tracking-tight">Gallery</h1>
            <p className="text-muted-foreground font-body mt-2">All our memories, uploaded by the squad.</p>
          </div>
          {user?.email === "dineshkumar2729305@gmail.com" && (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                multiple
                className="hidden"
                onChange={handleUpload}
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-display"
              >
                {uploading ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</>
                ) : (
                  <><Plus className="w-4 h-4 mr-2" /> Upload</>
                )}
              </Button>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : images.length === 0 ? (
          <div
            className="text-center py-24 border border-dashed border-border rounded-xl bg-card cursor-pointer hover:border-muted-foreground/30 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-display text-lg font-medium">No photos yet</p>
            <p className="text-muted-foreground font-body text-sm mt-1">Click here or use the button above to upload</p>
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

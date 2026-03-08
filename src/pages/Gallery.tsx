import { useState, useRef, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Loader2, Plus, Play, Image as ImageIcon, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import FolderList from "@/components/gallery/FolderList";
import MediaGrid from "@/components/gallery/MediaGrid";
import Lightbox from "@/components/gallery/Lightbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const ADMIN_EMAIL = "dineshkumar2729305@gmail.com";
const SLIDESHOW_INTERVAL = 4000;

const Gallery = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isAdmin = user?.email === ADMIN_EMAIL;

  const [lightbox, setLightbox] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [slideshow, setSlideshow] = useState(false);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [folderDialog, setFolderDialog] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const slideshowRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Fetch folders
  const { data: folders = [] } = useQuery({
    queryKey: ["gallery-folders"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("gallery_folders")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  // Fetch media for active folder (or all unfiled)
  const { data: media = [], isLoading } = useQuery({
    queryKey: ["gallery-media", activeFolder],
    queryFn: async () => {
      let query = supabase
        .from("posts")
        .select("id, caption, image_url, likes_count, location, created_at, media_type, folder_id")
        .not("image_url", "is", null)
        .order("created_at", { ascending: false });

      if (activeFolder) {
        query = query.eq("folder_id", activeFolder);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  // Slideshow
  const nextSlide = useCallback(() => {
    setLightbox((prev) => {
      if (prev === null) return 0;
      return prev >= media.length - 1 ? 0 : prev + 1;
    });
  }, [media.length]);

  useEffect(() => {
    if (slideshow && lightbox !== null) {
      slideshowRef.current = setInterval(nextSlide, SLIDESHOW_INTERVAL);
    }
    return () => { if (slideshowRef.current) clearInterval(slideshowRef.current); };
  }, [slideshow, lightbox, nextSlide]);

  const startSlideshow = () => { setLightbox(0); setSlideshow(true); };
  const stopSlideshow = () => { setSlideshow(false); if (slideshowRef.current) clearInterval(slideshowRef.current); };
  const closeLightbox = () => { setLightbox(null); stopSlideshow(); };

  // Create folder
  const handleCreateFolder = async () => {
    if (!newFolderName.trim() || !user) return;
    const { error } = await supabase.from("gallery_folders").insert({ name: newFolderName.trim(), created_by: user.id });
    if (error) { toast({ title: "Failed to create folder", description: error.message, variant: "destructive" }); return; }
    toast({ title: `Folder "${newFolderName.trim()}" created` });
    setNewFolderName("");
    setFolderDialog(false);
    queryClient.invalidateQueries({ queryKey: ["gallery-folders"] });
  };

  // Delete folder
  const handleDeleteFolder = async (folderId: string) => {
    const { error } = await supabase.from("gallery_folders").delete().eq("id", folderId);
    if (error) { toast({ title: "Delete failed", description: error.message, variant: "destructive" }); return; }
    if (activeFolder === folderId) setActiveFolder(null);
    toast({ title: "Folder deleted" });
    queryClient.invalidateQueries({ queryKey: ["gallery-folders"] });
  };

  // Delete media
  const handleDeleteMedia = async (postId: string) => {
    const post = media.find((m) => m.id === postId);
    if (post?.image_url) {
      const path = post.image_url.split("/post-images/")[1];
      if (path) await supabase.storage.from("post-images").remove([path]);
    }
    const { error } = await supabase.from("posts").delete().eq("id", postId);
    if (error) { toast({ title: "Delete failed", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Deleted" });
    queryClient.invalidateQueries({ queryKey: ["gallery-media"] });
  };

  // Upload
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !user) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const isVideo = file.type.startsWith("video/");
        const ext = file.name.split(".").pop();
        const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadError } = await supabase.storage.from("post-images").upload(path, file, { cacheControl: "3600", upsert: false });
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from("post-images").getPublicUrl(path);

        const { error: postError } = await supabase.from("posts").insert({
          user_id: user.id,
          image_url: urlData.publicUrl,
          caption: file.name.replace(/\.[^/.]+$/, ""),
          media_type: isVideo ? "video" : "image",
          folder_id: activeFolder,
        });
        if (postError) throw postError;
      }
      toast({ title: "Uploaded successfully!" });
      queryClient.invalidateQueries({ queryKey: ["gallery-media"] });
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const activeFolderName = activeFolder ? folders.find((f) => f.id === activeFolder)?.name : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            {activeFolder && (
              <button onClick={() => setActiveFolder(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                {activeFolderName || "Album"}
              </h1>
              <p className="text-muted-foreground font-body mt-1 text-sm">
                {media.length} {media.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {media.length > 1 && (
              <Button onClick={startSlideshow} variant="outline" className="border-border text-foreground hover:bg-accent font-display gap-2">
                <Play className="w-4 h-4" /> Slideshow
              </Button>
            )}
            {isAdmin && (
              <>
                <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleUpload} />
                <Button onClick={() => fileInputRef.current?.click()} disabled={uploading} className="bg-foreground text-background hover:bg-foreground/90 font-display gap-2">
                  {uploading ? <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</> : <><Plus className="w-4 h-4" /> Upload</>}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Folders (only on root view) */}
        {!activeFolder && (
          <FolderList
            folders={folders}
            isAdmin={isAdmin}
            onSelect={setActiveFolder}
            onCreate={() => setFolderDialog(true)}
            onDelete={handleDeleteFolder}
          />
        )}

        {/* Media Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : media.length === 0 ? (
          <div
            className="text-center py-24 border border-dashed border-border rounded-2xl bg-card cursor-pointer hover:border-muted-foreground/30 transition-colors"
            onClick={() => isAdmin && fileInputRef.current?.click()}
          >
            <ImageIcon className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
            <p className="text-foreground font-display text-lg font-medium">No memories yet</p>
            <p className="text-muted-foreground font-body text-sm mt-1">
              {activeFolder ? "This folder is empty" : "The album is empty"}
            </p>
          </div>
        ) : (
          <MediaGrid
            items={media}
            isAdmin={isAdmin}
            onSelect={(i) => { setLightbox(i); setSlideshow(false); }}
            onDelete={handleDeleteMedia}
          />
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && media[lightbox] && (
        <Lightbox
          items={media}
          index={lightbox}
          slideshow={slideshow}
          onClose={closeLightbox}
          onPrev={() => { stopSlideshow(); setLightbox(Math.max(0, lightbox - 1)); }}
          onNext={() => { stopSlideshow(); setLightbox(Math.min(media.length - 1, lightbox + 1)); }}
          onToggleSlideshow={() => slideshow ? stopSlideshow() : setSlideshow(true)}
        />
      )}

      {/* Create Folder Dialog */}
      <Dialog open={folderDialog} onOpenChange={setFolderDialog}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">New Folder</DialogTitle>
          </DialogHeader>
          <Input
            placeholder="Folder name"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body"
            onKeyDown={(e) => e.key === "Enter" && handleCreateFolder()}
          />
          <DialogFooter>
            <Button onClick={handleCreateFolder} className="bg-foreground text-background hover:bg-foreground/90 font-display">
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Gallery;

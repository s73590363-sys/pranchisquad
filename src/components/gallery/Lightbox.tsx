import { X, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

interface MediaItem {
  id: string;
  caption: string;
  image_url: string | null;
  likes_count: number;
  created_at: string;
  media_type: string;
}

interface LightboxProps {
  items: MediaItem[];
  index: number;
  slideshow: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleSlideshow: () => void;
}

const Lightbox = ({ items, index, slideshow, onClose, onPrev, onNext, onToggleSlideshow }: LightboxProps) => {
  const item = items[index];
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center" onClick={onClose}>
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 z-20">
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground font-body text-xs">{index + 1} / {items.length}</span>
          {slideshow && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" /> Slideshow
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {slideshow ? (
            <button className="text-muted-foreground hover:text-foreground transition-colors p-2" onClick={(e) => { e.stopPropagation(); onToggleSlideshow(); }}>
              <Pause className="w-5 h-5" />
            </button>
          ) : items.length > 1 ? (
            <button className="text-muted-foreground hover:text-foreground transition-colors p-2" onClick={(e) => { e.stopPropagation(); onToggleSlideshow(); }}>
              <Play className="w-5 h-5" />
            </button>
          ) : null}
          <button className="text-muted-foreground hover:text-foreground transition-colors p-2" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Nav arrows */}
      <button className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10 p-2" onClick={(e) => { e.stopPropagation(); onPrev(); }}>
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10 p-2" onClick={(e) => { e.stopPropagation(); onNext(); }}>
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Media */}
      {item.media_type === "video" ? (
        <video
          src={item.image_url!}
          controls
          autoPlay
          className="max-w-[92vw] max-h-[80vh] object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <img
          src={item.image_url!}
          alt={item.caption || "Full view"}
          className="max-w-[92vw] max-h-[80vh] object-contain transition-opacity duration-500"
          onClick={(e) => e.stopPropagation()}
        />
      )}

      {/* Bottom caption */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
        <p className="text-foreground font-display text-sm font-medium">{item.caption || "Untitled Memory"}</p>
        <p className="text-muted-foreground font-body text-xs mt-1">
          {new Date(item.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Progress bar for slideshow */}
      {slideshow && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
          <div className="h-full bg-foreground/60 animate-slideshow-progress" key={index} />
        </div>
      )}
    </div>
  );
};

export default Lightbox;

import { Heart, Trash2, Play } from "lucide-react";

interface MediaItem {
  id: string;
  caption: string;
  image_url: string | null;
  likes_count: number;
  location: string | null;
  created_at: string;
  media_type: string;
}

interface MediaGridProps {
  items: MediaItem[];
  isAdmin: boolean;
  onSelect: (index: number) => void;
  onDelete: (id: string) => void;
}

const MediaGrid = ({ items, isAdmin, onSelect, onDelete }: MediaGridProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
      {items.map((item, i) => (
        <div
          key={item.id}
          className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-sm bg-card"
          onClick={() => onSelect(i)}
        >
          {item.media_type === "video" ? (
            <video
              src={item.image_url!}
              className="w-full h-full object-cover"
              muted
              preload="metadata"
            />
          ) : (
            <img
              src={item.image_url!}
              alt={item.caption || `Memory ${i + 1}`}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
              loading="lazy"
            />
          )}

          {item.media_type === "video" && (
            <div className="absolute top-2 left-2 p-1 rounded-md bg-background/70 backdrop-blur-sm">
              <Play className="w-3.5 h-3.5 text-foreground fill-foreground" />
            </div>
          )}

          {isAdmin && (
            <button
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity z-10"
              onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

          <div className="absolute inset-0 flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2">
              <p className="text-foreground font-display text-xs font-semibold line-clamp-1">
                {item.caption || "Untitled"}
              </p>
              <div className="flex items-center justify-between mt-1">
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Heart className="w-2.5 h-2.5" /> {item.likes_count}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {new Date(item.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MediaGrid;

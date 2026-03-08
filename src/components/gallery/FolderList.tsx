import { FolderOpen, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Folder {
  id: string;
  name: string;
  cover_image_url: string | null;
  created_at: string;
}

interface FolderListProps {
  folders: Folder[];
  isAdmin: boolean;
  onSelect: (folderId: string) => void;
  onCreate: () => void;
  onDelete: (folderId: string) => void;
}

const FolderList = ({ folders, isAdmin, onSelect, onCreate, onDelete }: FolderListProps) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-semibold text-foreground">Folders</h2>
        {isAdmin && (
          <Button
            onClick={onCreate}
            variant="outline"
            size="sm"
            className="border-border text-foreground hover:bg-accent font-display gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> New Folder
          </Button>
        )}
      </div>
      {folders.length === 0 ? (
        <p className="text-muted-foreground text-sm font-body">No folders yet</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {folders.map((folder) => (
            <div
              key={folder.id}
              className="group relative rounded-xl overflow-hidden bg-card border border-border cursor-pointer hover:border-muted-foreground/30 transition-all"
              onClick={() => onSelect(folder.id)}
            >
              <div className="aspect-square relative">
                {folder.cover_image_url ? (
                  <img src={folder.cover_image_url} alt={folder.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary">
                    <FolderOpen className="w-10 h-10 text-muted-foreground/40" />
                  </div>
                )}
                {isAdmin && (
                  <button
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => { e.stopPropagation(); onDelete(folder.id); }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="p-3">
                <p className="font-display text-sm font-medium text-foreground truncate">{folder.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FolderList;

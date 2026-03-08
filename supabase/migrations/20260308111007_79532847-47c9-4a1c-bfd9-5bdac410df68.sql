
-- Create gallery_folders table
CREATE TABLE public.gallery_folders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  cover_image_url text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  created_by uuid NOT NULL
);

ALTER TABLE public.gallery_folders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Folders viewable by authenticated" ON public.gallery_folders FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admin can insert folders" ON public.gallery_folders FOR INSERT TO authenticated WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Admin can delete folders" ON public.gallery_folders FOR DELETE TO authenticated USING (auth.uid() = created_by);
CREATE POLICY "Admin can update folders" ON public.gallery_folders FOR UPDATE TO authenticated USING (auth.uid() = created_by);

-- Add folder_id and media_type to posts
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS folder_id uuid REFERENCES public.gallery_folders(id) ON DELETE SET NULL;
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS media_type text NOT NULL DEFAULT 'image';

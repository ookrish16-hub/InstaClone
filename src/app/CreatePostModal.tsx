"use client";
import React, { useState } from 'react';
import { createClient } from "@/app/lib/supabase/client";
import { Icon } from './Icons';
import { Post, ME } from './data';

type CreatePostModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated: (newPost: Post) => void;
};

const VIBES = ['✨', '🔥', '🌊', '🌴', '🎨', '🚀', '💜', '⚡'];

export default function CreatePostModal({ isOpen, onClose, onPostCreated }: CreatePostModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [vibe, setVibe] = useState('✨');
  const [isUploading, setIsUploading] = useState(false);

  const supabase = createClient();

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImagePreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !caption.trim()) return;

    setIsUploading(true);
    let imageUrl = '';

    // 1. Upload to Supabase Storage
    if (file) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${ME.id}-${Date.now()}.${fileExt}`;
      
      const { data, error } = await supabase.storage
        .from('posts')
        .upload(`public/${fileName}`, file);

      if (error) {
        console.error("Upload error:", error);
        setIsUploading(false);
        return;
      }

      // 2. Get the public URL of the uploaded image
      const { data: publicUrlData } = supabase.storage
        .from('posts')
        .getPublicUrl(`public/${fileName}`);
        
      imageUrl = publicUrlData.publicUrl;
    }

    // 3. Construct the new post (Next step: insert this into a Supabase Database table)
    const newPost: Post & { imageUrl?: string } = {
      id: `post-${Date.now()}`,
      userId: ME.id,
      colors: ['#2a52be', '#f62681'],
      vibe: vibe,
      likes: 0,
      caption: caption,
      time: 'Just now',
      comments: [],
      imageUrl: imageUrl, // Now contains a real cloud URL!
    };

    onPostCreated(newPost);
    
    // Cleanup
    setFile(null);
    setImagePreview(null);
    setCaption('');
    setIsUploading(false);
    onClose();
  };

  return (
    <div className="app-fade fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="app-glass relative w-full max-w-lg overflow-hidden rounded-3xl p-6 shadow-2xl border border-white/15" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <h2 className="text-lg font-semibold">Create New Post</h2>
          <button type="button" onClick={onClose} disabled={isUploading} className="text-[#a0a0a0] hover:text-white disabled:opacity-50">
            <Icon name="x" size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-white/20 bg-black/40">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <label className="flex cursor-pointer flex-col items-center gap-2 text-[#a0a0a0] hover:text-white">
                <Icon name="plus" size={36} />
                <span className="text-sm font-medium">Click to select photo</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
            )}
            {imagePreview && !isUploading && (
              <button type="button" onClick={() => { setImagePreview(null); setFile(null); }} className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-black">
                <Icon name="x" size={18} />
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#a0a0a0]">Choose Vibe</label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {VIBES.map((v) => (
                <button key={v} type="button" onClick={() => setVibe(v)} disabled={isUploading} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg transition-transform ${vibe === v ? 'bg-white/20 scale-110 border border-[#f62681]' : 'bg-white/5 hover:bg-white/10'}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <textarea value={caption} onChange={(e) => setCaption(e.target.value)} disabled={isUploading} placeholder="Write a caption..." rows={3} className="app-input w-full rounded-xl p-3 text-sm focus:outline-none" />
          </div>

          <button type="submit" disabled={isUploading || (!file && !caption.trim())} className="btn-primary app-gradient app-glow mt-2 w-full rounded-xl py-3 font-semibold text-white transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed">
            {isUploading ? 'Uploading to Cloud...' : 'Share Post'}
          </button>
        </form>
      </div>
    </div>
  );
}
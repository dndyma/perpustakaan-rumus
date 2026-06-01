'use client';

import { useFavoriteStore } from '@/store/useFavoriteStore';
import { Star, StarOff } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FavoriteButtonProps {
  formula: {
    id: string;
    slug: string;
    title: string;
    subcategory: string | null;
    equation: string;
  };
}

export default function FavoriteButton({ formula }: FavoriteButtonProps) {
  const [mounted, setMounted] = useState(false);
  const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg shadow-sm whitespace-nowrap self-start opacity-50 cursor-not-allowed">
        <Star size={18} />
        <span>Memuat...</span>
      </button>
    );
  }

  const isSaved = isFavorite(formula.id);

  const toggleFavorite = () => {
    if (isSaved) {
      removeFavorite(formula.id);
    } else {
      addFavorite(formula);
    }
  };

  return (
    <button 
      onClick={toggleFavorite}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm transition-colors whitespace-nowrap self-start border
        ${isSaved 
          ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90' 
          : 'bg-card border-border hover:bg-muted text-foreground'
        }
      `}
    >
      {isSaved ? <StarOff size={18} /> : <Star size={18} />}
      <span>{isSaved ? 'Hapus Simpanan' : 'Simpan'}</span>
    </button>
  );
}

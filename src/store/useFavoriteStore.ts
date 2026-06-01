import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoriteFormula {
  id: string;
  slug: string;
  title: string;
  subcategory: string | null;
  equation: string;
}

interface FavoriteState {
  favorites: FavoriteFormula[];
  addFavorite: (formula: FavoriteFormula) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (formula) =>
        set((state) => {
          if (!state.favorites.some((f) => f.id === formula.id)) {
            return { favorites: [...state.favorites, formula] };
          }
          return state;
        }),
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),
      isFavorite: (id) => get().favorites.some((f) => f.id === id),
    }),
    {
      name: 'formula-favorites',
    }
  )
);

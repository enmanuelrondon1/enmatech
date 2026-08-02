// src/context/FavoritesContext.tsx
'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';

type FavoriteItem = {
  id: string;
  productId: string;
  product: {
    id: string;
    name: string;
    slug: string;
    price: string;
    salePrice: string | null;
    images: string[];
    stock: number;
  };
};

type FavoritesContextType = {
  favorites: FavoriteItem[];
  favoriteIds: Set<string>;
  loading: boolean;
  toggleFavorite: (productId: string) => Promise<{ ok: boolean; needsLogin?: boolean }>;
  isFavorite: (productId: string) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshFavorites = useCallback(async () => {
    if (!session?.user) {
      setFavorites([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const res = await fetch('/api/favoritos');
    const data = await res.json();
    setFavorites(data.favorites ?? []);
    setLoading(false);
  }, [session?.user]);

  useEffect(() => {
    refreshFavorites();
  }, [refreshFavorites]);

  const toggleFavorite = async (productId: string) => {
    if (!session?.user) {
      return { ok: false, needsLogin: true };
    }

    const alreadyFavorite = favorites.some((f) => f.productId === productId);
    const previousFavorites = favorites;

    // Actualización optimista
    if (alreadyFavorite) {
      setFavorites((current) => current.filter((f) => f.productId !== productId));
      const res = await fetch(`/api/favoritos/${productId}`, { method: 'DELETE' });
      if (!res.ok) {
        setFavorites(previousFavorites);
        return { ok: false };
      }
    } else {
      const res = await fetch('/api/favoritos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });
      if (res.ok) {
        await refreshFavorites();
      } else {
        return { ok: false };
      }
    }

    return { ok: true };
  };

  const favoriteIds = new Set(favorites.map((f) => f.productId));
  const isFavorite = (productId: string) => favoriteIds.has(productId);

  return (
    <FavoritesContext.Provider value={{ favorites, favoriteIds, loading, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites debe usarse dentro de FavoritesProvider');
  return ctx;
}
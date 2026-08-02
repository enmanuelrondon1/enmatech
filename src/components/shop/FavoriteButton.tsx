// src/components/shop/FavoriteButton.tsx
'use client';

import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';
import { useFavorites } from '@/context/FavoritesContext';

export function FavoriteButton({
  productId,
  size = 'default',
}: {
  productId: string;
  size?: 'default' | 'small';
}) {
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(productId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault(); // evita navegar si el botón está dentro de un <Link>
    e.stopPropagation();

    const result = await toggleFavorite(productId);
    if (result.needsLogin) {
      router.push('/login');
    }
  };

  const sizeClasses = size === 'small' ? 'h-7 w-7' : 'h-11 w-11';
  const iconSize = size === 'small' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <button
      onClick={handleClick}
      aria-label={active ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      className={`flex ${sizeClasses} shrink-0 items-center justify-center rounded-lg border transition ${
        active
          ? 'border-[var(--color-accent-sale)] bg-red-50 text-[var(--color-accent-sale)]'
          : 'border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent-sale)] hover:text-[var(--color-accent-sale)]'
      }`}
    >
      <Heart className={iconSize} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}
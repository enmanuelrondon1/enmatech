// src/context/CartContext.tsx
'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';

type CartItem = {
  id: string;
  quantity: number;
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

type CartContextType = {
  items: CartItem[];
  itemCount: number;
  loading: boolean;
  addItem: (productId: string, quantity: number) => Promise<{ ok: boolean; needsLogin?: boolean }>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  refreshCart: () => Promise<void>;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    if (!session?.user) {
      setItems([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const res = await fetch('/api/carrito');
    const data = await res.json();
    setItems(data.items ?? []);
    setLoading(false);
  }, [session?.user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = async (productId: string, quantity: number) => {
    if (!session?.user) {
      return { ok: false, needsLogin: true };
    }
    const res = await fetch('/api/carrito', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    if (res.ok) await refreshCart();
    return { ok: res.ok };
  };

  // Actualización optimista: cambia el estado local al instante,
  // sincroniza con el servidor en segundo plano, revierte si falla.
  const updateQuantity = async (itemId: string, quantity: number) => {
    const previousItems = items;

    setItems((current) =>
      current.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );

    const res = await fetch(`/api/carrito/${itemId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity }),
    });

    if (!res.ok) {
      setItems(previousItems);
    }
  };

  const removeItem = async (itemId: string) => {
    const previousItems = items;

    setItems((current) => current.filter((item) => item.id !== itemId));

    const res = await fetch(`/api/carrito/${itemId}`, { method: 'DELETE' });

    if (!res.ok) {
      setItems(previousItems);
    }
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, itemCount, loading, addItem, updateQuantity, removeItem, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}
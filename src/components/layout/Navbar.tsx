// src/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  Package,
  LogOut,
} from "lucide-react";

const navLinks = [
  { href: "/productos", label: "Productos" },
  { href: "/productos?oferta=true", label: "Ofertas" },
];

export function Navbar() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("buscar") ?? "");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const isAdmin = session?.user?.role === "ADMIN";

  const { itemCount } = useCart();
  const { favorites } = useFavorites();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (query.trim()) {
        router.push(`/productos?buscar=${encodeURIComponent(query.trim())}`);
      } else if (pathname === "/productos" && searchParams.get("buscar")) {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("buscar");
        router.push(`/productos?${params.toString()}`);
      }
    }, 500);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 lg:px-8">
        {/* IZQUIERDA: menú móvil + logo */}
        <div className="flex flex-1 items-center gap-6">
          <button
            className="text-[var(--color-text)] md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          <Link
            href="/"
            className="whitespace-nowrap text-xl font-bold tracking-tight text-[var(--color-text)]"
          >
            Enma<span className="text-[var(--color-primary)]">Tech</span>
          </Link>
        </div>

        {/* CENTRO: rutas */}
        <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-1 text-sm font-medium text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
        </nav>

        {/* DERECHA: buscador expandible + iconos + auth */}
        <div className="flex flex-1 items-center justify-end gap-3 md:gap-4">
          {/* Buscador — píldora que se expande en hover/focus, contenida y sin empujar el layout */}
          <div className="group relative hidden h-9 items-center md:flex">
            <div className="flex h-9 w-9 items-center overflow-hidden rounded-full border border-transparent bg-[var(--color-background-alt)] transition-all duration-300 ease-in-out group-hover:w-56 group-hover:border-[var(--color-border)] group-focus-within:w-56 group-focus-within:border-[var(--color-border)]">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center text-[var(--color-text-muted)]">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full bg-transparent pr-1 text-sm outline-none placeholder:text-[var(--color-text-muted)]"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Limpiar búsqueda"
                  className="flex h-9 w-8 flex-shrink-0 items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-accent-sale)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <Link
            href="/favoritos"
            aria-label="Favoritos"
            className="relative hidden text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] sm:block"
          >
            <Heart className="h-5 w-5" />
            {favorites.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-accent-sale)] text-[10px] font-bold text-white">
                {favorites.length > 9 ? "9+" : favorites.length}
              </span>
            )}
          </Link>

          <Link
            href="/carrito"
            aria-label="Carrito"
            className="relative text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
          >
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-accent-sale)] text-[10px] font-bold text-white">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>

          <div className="hidden h-6 w-px bg-[var(--color-border)] sm:block" />

          {status === "loading" ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-[var(--color-border)]" />
          ) : session ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-1.5 rounded-full p-1 text-sm text-[var(--color-text)] transition-colors hover:bg-[var(--color-border)]/50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white">
                  {session.user?.name?.charAt(0).toUpperCase() ?? (
                    <User className="h-4 w-4" />
                  )}
                </span>
                <ChevronDown
                  className={`hidden h-4 w-4 text-[var(--color-text-muted)] transition-transform lg:inline ${userMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 z-50 mt-2 w-52 origin-top-right rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] py-1 shadow-xl">
                  <div className="border-b border-[var(--color-border)] px-4 py-2">
                    <p className="truncate text-sm font-medium text-[var(--color-text)]">
                      {session.user?.name}
                    </p>
                    <p className="truncate text-xs text-[var(--color-text-muted)]">
                      {session.user?.email}
                    </p>
                  </div>
                  <Link
                    href="/cuenta"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-border)]/50"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    Mi cuenta
                  </Link>
                  <Link
                    href="/pedidos"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-border)]/50"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <Package className="h-4 w-4" />
                    Mis pedidos
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-primary)] hover:bg-[var(--color-border)]/50"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Panel admin
                    </Link>
                  )}
                  <div className="my-1 h-px bg-[var(--color-border)]" />
                  <button
                    onClick={() => signOut()}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-[var(--color-accent-sale)] hover:bg-[var(--color-border)]/50"
                  >
                    <LogOut className="h-4 w-4" />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="whitespace-nowrap rounded-md bg-[var(--color-primary)] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-dark)]"
            >
              Iniciar sesión
            </Link>
          )}
        </div>
      </div>

      {/* MENÚ MÓVIL */}
      {mobileMenuOpen && (
        <div className="space-y-4 border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 py-4 md:hidden">
          <div className="flex items-center rounded-md border border-[var(--color-border)] px-3 py-2 focus-within:border-[var(--color-primary)]">
            <Search className="mr-2 h-4 w-4 text-[var(--color-text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full bg-transparent text-sm outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
              >
                <X className="h-4 w-4 text-[var(--color-text-muted)]" />
              </button>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className="block text-sm font-medium text-[var(--color-primary)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Panel admin
            </Link>
          )}
          <Link
            href="/favoritos"
            className="block text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Favoritos
          </Link>
        </div>
      )}
    </header>
  );
}

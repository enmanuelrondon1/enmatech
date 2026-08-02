// src/app/(auth)/login/page.tsx
'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Zap } from 'lucide-react';
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await signIn('credentials', { email, password, redirect: false });

    setLoading(false);

    if (res?.error) {
      setError('Correo o contraseña incorrectos');
      return;
    }

    router.push('/');
    router.refresh();
  };

  return (
    <div className="grid min-h-[calc(100vh-65px)] lg:grid-cols-2">
      {/* Panel de branding */}
      <div className="hidden flex-col justify-between bg-[var(--color-primary-dark)] p-10 text-white lg:flex">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Zap className="h-6 w-6" />
          Enma<span className="text-blue-300">Tech</span>
        </Link>
        <div>
          <h2 className="text-3xl font-bold leading-tight">
            La tecnología que se adapta a ti.
          </h2>
          <p className="mt-3 max-w-sm text-blue-100">
            Audífonos, cámaras, smartwatches y más — con envío rápido y garantía en cada compra.
          </p>
        </div>
        <p className="text-sm text-blue-200">© {new Date().getFullYear()} EnmaTech</p>
      </div>

      {/* Formulario */}
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <h1 className="mb-2 text-2xl font-bold text-[var(--color-text)]">Inicia sesión</h1>
          <p className="mb-8 text-sm text-[var(--color-text-muted)]">
            Ingresa tus datos para continuar
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-[var(--color-accent-sale)]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-lg bg-[var(--color-primary)] py-2.5 text-sm font-medium text-white transition hover:bg-[var(--color-primary-dark)] disabled:opacity-50"
            >
              {loading ? 'Ingresando...' : 'Entrar'}
            </button>
          </form>

            <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[var(--color-border)]" />
          <span className="text-xs text-[var(--color-text-muted)]">o</span>
          <div className="h-px flex-1 bg-[var(--color-border)]" />
        </div>

        <GoogleSignInButton />

          <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
            ¿No tienes cuenta?{' '}
            <Link href="/registro" className="font-medium text-[var(--color-primary)] hover:underline">
              Regístrate
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
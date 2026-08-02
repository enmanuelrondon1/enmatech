// src/app/api/admin/productos/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') {
    return null;
  }
  return session;
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 403 });

  const body = await req.json();

  try {
    const product = await prisma.product.create({ data: body });
    return NextResponse.json(product);
  } catch {
    return NextResponse.json({ error: 'No se pudo crear el producto (¿slug duplicado?)' }, { status: 400 });
  }
}
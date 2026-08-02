// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 30000,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Sembrando categorías...');
  const categories = [
    { name: 'Audífonos', slug: 'audifonos', image: '/categorias/audifonos.jpg' },
    { name: 'Smartwatches', slug: 'smartwatches', image: '/categorias/smartwatches.webp' },
    { name: 'Cámaras', slug: 'camaras', image: '/categorias/camaras.webp' },
    { name: 'Bocinas', slug: 'bocinas', image: '/categorias/bocinas.jpg' },
    { name: 'Earbuds', slug: 'earbuds', image: '/categorias/earbuds.jpg' },
  ];
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  const audifonos = await prisma.category.findUniqueOrThrow({ where: { slug: 'audifonos' } });
  const camaras = await prisma.category.findUniqueOrThrow({ where: { slug: 'camaras' } });
  const earbuds = await prisma.category.findUniqueOrThrow({ where: { slug: 'earbuds' } });
  const smartwatches = await prisma.category.findUniqueOrThrow({ where: { slug: 'smartwatches' } });
  const bocinas = await prisma.category.findUniqueOrThrow({ where: { slug: 'bocinas' } });
  console.log('Sembrando productos...');
  const products = [
    {
      name: 'Apple AirPods Pro 2',
      slug: 'apple-airpods-pro-2',
      description: 'Audífonos inalámbricos con cancelación activa de ruido y audio espacial.',
      price: 249,
      salePrice: 189,
      stock: 50,
      images: ['/productos/airpods-pro.jpg'],
      categoryId: earbuds.id,
    },
    {
      name: 'Sony Alpha a6400 Mirrorless',
      slug: 'sony-alpha-a6400',
      description: 'Cámara mirrorless APS-C con autoenfoque rápido y video 4K.',
      price: 749,
      salePrice: 649,
      stock: 15,
      images: ['/productos/sony-a6400.jpg'],
      categoryId: camaras.id,
    },
    {
      name: 'JBL Charge 5',
      slug: 'jbl-charge-5',
      description: 'Bocina Bluetooth portátil resistente al agua con powerbank integrado.',
      price: 179,
      salePrice: 129,
      stock: 40,
      images: ['/productos/jbl-charge-5.jpg'],
      categoryId: bocinas.id,
    },
    {
      name: 'Apple Watch Series 9',
      slug: 'apple-watch-series-9',
      description: 'Smartwatch con monitor de salud avanzado y pantalla siempre activa.',
      price: 399,
      salePrice: 299,
      stock: 25,
      images: ['/productos/apple-watch-9.jpg'],
      categoryId: smartwatches.id,
    },
    {
      name: 'Bose QuietComfort Headphones',
      slug: 'bose-quietcomfort',
      description: 'Audífonos over-ear con la mejor cancelación de ruido del mercado.',
      price: 199,
      salePrice: 149.0,
      stock: 30,
      images: ['/productos/QuietComfort.jpg'],
      categoryId: audifonos.id,
    },
  ];
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log('Seed completado ✅');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
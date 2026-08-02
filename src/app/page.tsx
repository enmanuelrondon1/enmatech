// src/app/page.tsx
import { Hero } from '@/components/shop/Hero';
import { BenefitsBar } from '@/components/shop/BenefitsBar';
import { CategoryGrid } from '@/components/shop/CategoryGrid';
import { DealsOfTheDay } from '@/components/shop/DealsOfTheDay';
import { PromoBanners } from '@/components/shop/PromoBanners';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BenefitsBar />
      <CategoryGrid />
      <DealsOfTheDay />
      <PromoBanners />
    </main>
  );
}
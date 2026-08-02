// src/components/shop/BenefitsBar.tsx
import { Truck, RotateCcw, ShieldCheck, Headphones } from 'lucide-react';

const benefits = [
  { icon: Truck, title: 'Envío gratis', subtitle: 'En pedidos +$50' },
  { icon: RotateCcw, title: 'Devoluciones fáciles', subtitle: '30 días de garantía' },
  { icon: ShieldCheck, title: 'Pago seguro', subtitle: 'Checkout 100% protegido' },
  { icon: Headphones, title: 'Soporte 24/7', subtitle: 'Siempre disponibles' },
];

export function BenefitsBar() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-background)]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 lg:grid-cols-4 lg:px-8">
        {benefits.map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="flex items-center gap-3">
            <Icon className="h-6 w-6 shrink-0 text-[var(--color-primary)]" />
            <div>
              <p className="text-sm font-semibold text-[var(--color-text)]">{title}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
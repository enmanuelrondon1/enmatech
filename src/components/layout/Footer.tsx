import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const footerLinks: Record<string, { label: string; href: string }[]> = {
  "Enlaces rápidos": [
    { label: "Sobre nosotros", href: "/sobre-nosotros" },
    { label: "Nuestros servicios", href: "/productos" },
    { label: "Política de privacidad", href: "/privacidad" },
    { label: "Términos y condiciones", href: "/terminos" },
  ],
  "Atención al cliente": [
    { label: "Contacto", href: "/contacto" },
    { label: "Rastrear pedido", href: "/pedidos" },
    { label: "Devoluciones y reembolsos", href: "/devoluciones" },
    { label: "Información de envío", href: "/envios" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-background-alt)]">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="text-xl font-bold text-[var(--color-text)]"
            >
              Enma<span className="text-[var(--color-primary)]">Tech</span>
            </Link>

            <p className="mt-3 max-w-xs text-sm text-[var(--color-text-muted)]">
              Ofreciendo lo mejor y más reciente en tecnología, desde 2026. Tu
              tienda de confianza para cada momento digital.
            </p>

            <div className="mt-4 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FaInstagram className="h-4 w-4" />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-[var(--color-text)]">
                {title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold text-[var(--color-text)]">
              Newsletter
            </h3>
            <p className="mb-3 text-sm text-[var(--color-text-muted)]">
              Suscríbete para recibir ofertas exclusivas y novedades.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Tu correo"
                className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-primary-dark)]"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-center text-xs text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} EnmaTech. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

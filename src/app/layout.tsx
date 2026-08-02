// src/app/layout.tsx
import type { Metadata } from "next";
import { Providers } from "./providers";
import { Suspense } from "react";
import { Navbar } from "../components/layout/Navbar";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "EnmaTech | Tecnología que se adapta a ti",
  description:
    "Tienda online de electrónica: audífonos, cámaras, smartwatches y más.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/android-chrome-192x192.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <Suspense
            fallback={
              <div className="h-[65px] border-b border-[var(--color-border)]" />
            }
          >
            <Navbar />
          </Suspense>
       <div className="flex-1">{children}</div>
       <Footer />
        </Providers>
      </body>
    </html>
  );
}

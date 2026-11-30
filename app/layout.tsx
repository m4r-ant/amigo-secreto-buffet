import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noche de Magia | Organiza tu Amigo Secreto y Buffet",
  description:
    "Crea tu celebración navideña, organiza el intercambio de regalos, comparte tu lista de deseos y distribuye el buffet.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      {/* Browser add-ons can inject arbitrary data-* attributes directly into body.
          Ignore that one attribute-level hydration discrepancy, not component mismatches. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

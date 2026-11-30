import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Noche de Magia | Amigo Secreto + Buffet",
  description: "Organiza tu amigo secreto, comparte tus deseos y descubre qué llevar al buffet navideño.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}

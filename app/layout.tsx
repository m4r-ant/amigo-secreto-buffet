import type { Metadata } from "next";
import { CinematicBackdrop } from "@/components/cinematic-backdrop";
import "./globals.css";
import "./cinematic.css";

export const metadata: Metadata = {
  title: "Noche de Magia | Amigo secreto & buffet",
  description: "Organiza un amigo secreto navideño, comparte tus deseos y coordina el buffet en un solo lugar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <link rel="stylesheet" href="https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium" />
        <link rel="stylesheet" href="https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg" />
      </head>
      <body suppressHydrationWarning>
        <CinematicBackdrop />
        {children}
      </body>
    </html>
  );
}

import Link from "next/link";
import { ArrowUpRight, Gift, Sparkles } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="Noche de Magia — Inicio">
          <span className="brand-icon" aria-hidden="true"><Gift size={21} strokeWidth={1.65} /></span>
          <span className="brand-type">
            <strong>Noche de Magia</strong>
            <small>AMIGO SECRETO · BUFFET</small>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Navegación principal">
          <Link href="/#como-funciona">Cómo funciona</Link>
          <Link href="/#beneficios">La experiencia</Link>
          <Link href="/participar">Explorar demo</Link>
        </nav>
        <Link href="/organizar" className="nav-button">
          Crear evento <ArrowUpRight size={17} aria-hidden="true"/>
        </Link>
      </div>
    </header>
  );
}

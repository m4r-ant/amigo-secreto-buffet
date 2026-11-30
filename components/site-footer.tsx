import Link from "next/link";
import { Gift, Heart, ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link href="/" className="footer-brand"><Gift size={20} strokeWidth={1.65}/> Noche de Magia</Link>
        <div className="footer-meta"><span>Una celebración hecha para compartir.</span><span>Proyecto en desarrollo</span></div>
        <Link href="/organizar" className="footer-link">Organiza tu evento <ArrowUpRight size={14}/></Link>
      </div>
      <div className="container footer-bottom">
        <span>Diseñado con atención a cada detalle</span>
        <span>Amigo secreto <Heart size={12} aria-hidden="true"/> Buffet compartido</span>
      </div>
    </footer>
  );
}

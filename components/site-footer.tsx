import Link from "next/link";
import { Gift, Heart } from "lucide-react";
export function SiteFooter() {
  return <footer className="footer"><div className="container footer-inner">
    <Link href="/" className="footer-brand"><Gift size={19}/> Noche de Magia</Link>
    <span>Hecho para compartir momentos especiales <Heart size={13} fill="currentColor"/></span>
    <span>© {new Date().getFullYear()} · Proyecto en desarrollo</span>
  </div></footer>;
}

import Link from "next/link";
import { Gift, Sparkles } from "lucide-react";
export function SiteHeader() {
  return <header className="site-header"><div className="container nav-inner">
    <Link href="/" className="brand"><span className="brand-icon"><Gift size={19}/></span><span>Noche de <strong>Magia</strong><small>AMIGO SECRETO + BUFFET</small></span></Link>
    <nav className="nav-links"><Link href="/#como-funciona">Cómo funciona</Link><Link href="/#beneficios">La experiencia</Link></nav>
    <Link href="/organizar" className="nav-button">Crear mi evento <Sparkles size={15}/></Link>
  </div></header>;
}

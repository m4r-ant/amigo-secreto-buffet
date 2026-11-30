import Link from "next/link";
import { ArrowRight, Gift, Heart, PartyPopper, Sparkles, UtensilsCrossed, CheckCircle2, Snowflake, Star, WandSparkles, ShieldCheck, TreePine } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ChristmasFoilCard } from "@/components/christmas-foil-card";
import { FestiveAtmosphere } from "@/components/festive-atmosphere";
import { FestiveScrollReveal } from "@/components/festive-scroll-reveal";
const steps=[
{number:"01",icon:Heart,title:"Reúne a tu gente",text:"Crea tu celebración y comparte un enlace mágico para invitar a todos."},
{number:"02",icon:Gift,title:"Descubre tu secreto",text:"Cada invitado conoce en privado a quién le toca sorprender."},
{number:"03",icon:UtensilsCrossed,title:"Comparte la mesa",text:"Repartimos los platos del buffet para que nada falte en la cena."},
];
export default function Home() {
 return <div className="site-shell">
 <SiteHeader />
 <main>
 <FestiveScrollReveal/>
 <section className="hero"><FestiveAtmosphere/><div className="hero-glow hero-glow-left"/><div className="hero-glow hero-glow-right"/>
 <div className="hero-snow snow-one">✳</div><div className="hero-snow snow-two">✦</div><div className="hero-snow snow-three">✳</div>
 <div className="container hero-grid">
 <div className="hero-copy">
 <div className="eyebrow"><Sparkles size={14}/> LA MAGIA DE COMPARTIR</div>
 <h1>Esta Navidad,<br/>regala <em>momentos</em><br/>inolvidables<span className="hero-period">.</span></h1>
 <p>Un amigo secreto, una mesa llena de sabores y muchas sorpresas. Organiza tu intercambio navideño en un solo lugar.</p>
 <div className="hero-actions"><Link href="/organizar" className="button button-gold festive-snow-button">Crear mi evento <ArrowRight size={17}/></Link><Link href="/participar" className="button button-outline">Ver demostración</Link></div>
 <div className="hero-note"><span className="avatar-stack"><i>🎅</i><i>🎄</i><i>🎁</i></span><span>Más momentos juntos, menos complicaciones.</span></div>
 </div>
 <div className="hero-visual" aria-label="Ilustración decorativa de regalo de Navidad">
 <div className="visual-orbit visual-orbit-one"/><div className="visual-orbit visual-orbit-two"/>
 <span className="orbit-star star-a">✦</span><span className="orbit-star star-b">✧</span><span className="orbit-star star-c">✳</span>
 <ChristmasFoilCard/>
 <div className="floating-tag floating-tag-top"><span className="tag-icon">🎁</span><span>¡Sorpresa garantizada!<small>Tu amigo secreto te espera</small></span></div>
 <div className="floating-tag floating-tag-bottom"><span className="tag-icon">🍽️</span><span>Buffet organizado<small>Todos llevan algo especial</small></span></div>
 </div>
 </div>
 <div className="hero-bottom-curve"/>
 </section>
 <section id="como-funciona" className="how-section section-padding"><div className="container">
 <div className="section-heading"><span className="section-kicker"><Star size={14}/> ASÍ DE FÁCIL</span><h2>Tres pasos para una <em>Navidad mágica</em></h2><p>Nos encargamos de la organización, tú disfrutas lo que realmente importa.</p></div>
 <div className="steps-grid">{steps.map(({number,icon:Icon,title,text})=><div className="step-card" data-festive-reveal="" key={number}><div className="step-number">{number}</div><div className="step-icon"><Icon size={28} strokeWidth={1.65}/></div><h3>{title}</h3><p>{text}</p></div>)}</div>
 </div></section>
 <section id="beneficios" className="features-section section-padding"><div className="container features-grid"><div className="features-copy" data-festive-reveal="">
 <span className="section-kicker"><Snowflake size={14}/> TODO EN UN SOLO LUGAR</span><h2>Menos estrés.<br/><em>Más celebración.</em></h2><p>Desde el primer invitado hasta el último regalo, mantenemos cada detalle de tu fiesta bajo control.</p>
 <div className="feature-list"><div><span><Gift size={18}/></span><section><h3>Sorteo privado y justo</h3><p>Cada persona regala y recibe un obsequio.</p></section></div>
 <div><span><Heart size={18}/></span><section><h3>Listas de deseos personales</h3><p>Inspira a tu amigo secreto con ideas de regalos.</p></section></div>
 <div><span><UtensilsCrossed size={18}/></span><section><h3>Un buffet sin duplicados</h3><p>Distribuye platos y porciones entre participantes.</p></section></div>
 <div><span><ShieldCheck size={18}/></span><section><h3>Tu sorpresa se mantiene secreta</h3><p>Los resultados reales estarán protegidos por acceso privado.</p></section></div></div>
 </div><div className="feature-art" data-festive-reveal=""><div className="feature-snowglobe" aria-hidden="true"><div className="feature-snowglobe-glass"><TreePine size={32}/></div><span className="feature-snowglobe-base"/></div><div className="art-spark art-spark-a">✦</div><div className="art-spark art-spark-b">✳</div><div className="plate-circle"><span>🍗</span></div><div className="feature-art-card"><span>🎄</span><div><b>La mejor Navidad</b><small>Se celebra juntos</small></div><CheckCircle2 size={20}/></div><div className="art-ornament art-ornament-one"/><div className="art-ornament art-ornament-two"/></div>
 </div></section>
 <section className="cta-section"><div className="container"><div className="cta-panel" data-festive-reveal=""><div className="cta-sparkle">✦</div><span className="section-kicker">¿LISTO PARA CELEBRAR?</span><h2>Que comience la <em>magia</em></h2><p>Organiza una Navidad inolvidable con tus amigos, familia o compañeros.</p><Link href="/organizar" className="button button-gold festive-snow-button">Empezar ahora <WandSparkles size={17}/></Link><div className="cta-subtext"><PartyPopper size={15}/> La primera versión es una demostración visual</div></div></div></section>
 </main><SiteFooter/></div>;
}

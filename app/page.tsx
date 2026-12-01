import Link from "next/link";
import {
  ArrowUpRight, CalendarDays, Check, Gift, Heart,
  LockKeyhole, ShieldCheck, Sparkles, TreePine, UtensilsCrossed, UsersRound,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ChristmasFoilCard } from "@/components/christmas-foil-card";
import { FestiveAtmosphere } from "@/components/festive-atmosphere";
import { FestiveScrollReveal } from "@/components/festive-scroll-reveal";
import { CinematicPills, CinematicTypewriter } from "@/components/cinematic-ui";

const steps = [
  { number: "01", icon: UsersRound, title: "Reúne a los tuyos", detail: "Crea tu evento y prepara un espacio para cada invitado." },
  { number: "02", icon: Gift, title: "Comparte tus deseos", detail: "Inspira a tu amigo secreto con los regalos que te harían feliz." },
  { number: "03", icon: UtensilsCrossed, title: "Celebra sin complicaciones", detail: "Organiza la mesa y descubre qué aportará cada persona." },
];

const benefits = [
  { icon: LockKeyhole, title: "Un secreto bien guardado", description: "Cada participante conoce su asignación de forma privada." },
  { icon: Heart, title: "Regalos con intención", description: "Listas de deseos que hacen más fácil encontrar el regalo perfecto." },
  { icon: UtensilsCrossed, title: "Una mesa para todos", description: "Organiza los platos, cantidades y aportes del buffet." },
  { icon: ShieldCheck, title: "Los detalles bajo control", description: "Todo el evento en un mismo lugar, desde la invitación hasta la cena." },
];

export default function Home() {
  return (
    <div className="site-shell cinematic-home">
      <SiteHeader />
      <main>
        <FestiveScrollReveal />
        <section className="hero cinematic-hero" aria-labelledby="hero-title">
          <FestiveAtmosphere />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="cinematic-blurred-intro">
                Hola, bienvenido a Noche de Magia.
                <br/>Una forma especial de celebrar juntos.
              </p>
              <h1 id="hero-title">El mejor regalo <em>es estar juntos.</em></h1>
              <CinematicTypewriter text="Tu amigo secreto, los deseos y el buffet. Todo listo para una noche que merezca recordarse. ¿Empezamos?" />
              <CinematicPills />
              <div className="cinematic-hero-caption">
                <span className="cinematic-caption-dot" aria-hidden="true"/>
                UNA EXPERIENCIA NAVIDEÑA PARA COMPARTIR
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-visual-halo" aria-hidden="true"/>
              <div className="hero-visual-outline" aria-hidden="true"/>
              <ChristmasFoilCard />
              <div className="floating-tag floating-tag-top">
                <span className="tag-icon"><Gift size={19} strokeWidth={1.6}/></span>
                <span><strong>Amigo secreto</strong><small>Una sorpresa que emociona</small></span>
              </div>
              <div className="floating-tag floating-tag-bottom">
                <span className="tag-icon"><UtensilsCrossed size={19} strokeWidth={1.6}/></span>
                <span><strong>Buffet compartido</strong><small>Cada invitado aporta algo</small></span>
              </div>
            </div>
          </div>
          <div className="cinematic-hero-index" aria-hidden="true">01 / 04 <span>DESLIZA PARA DESCUBRIR ↓</span></div>
        </section>

        <section id="como-funciona" className="how-section section-padding" aria-labelledby="how-title">
          <div className="container">
            <div className="section-heading" data-festive-reveal="">
              <span className="section-kicker">01 / CÓMO FUNCIONA</span>
              <h2 id="how-title">Todo comienza <em>con una invitación.</em></h2>
              <p>Una celebración memorable puede ser sencilla de organizar.</p>
            </div>
            <div className="steps-grid">
              {steps.map(({ number, icon: Icon, title, detail }) => (
                <article className="step-card" key={number} data-festive-reveal="">
                  <div className="step-number">{number}</div>
                  <div className="step-icon"><Icon size={28} strokeWidth={1.5} aria-hidden="true"/></div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <div className="step-bottom-line" aria-hidden="true"/>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="features-section section-padding" aria-labelledby="features-title">
          <div className="container features-grid">
            <div className="features-copy" data-festive-reveal="">
              <span className="section-kicker">02 / LA EXPERIENCIA</span>
              <h2 id="features-title">La magia está <em>en cada detalle.</em></h2>
              <p>Desde la primera invitación hasta el último regalo, todos participan y cada momento cuenta.</p>
              <div className="feature-list">
                {benefits.map(({ icon: Icon, title, description }) => (
                  <div className="feature-list-item" key={title}>
                    <span className="feature-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true"/></span>
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="feature-art" data-festive-reveal="" aria-label="Ilustración de una invitación navideña">
              <div className="invitation-orbit" aria-hidden="true"/>
              <div className="invitation-sheet">
                <div className="invitation-sheet-inner">
                  <TreePine className="invitation-tree" size={43} strokeWidth={1.05} aria-hidden="true" />
                  <p className="invitation-kicker">ESTÁS INVITADO</p>
                  <h3>Una noche <em>para compartir.</em></h3>
                  <span className="invitation-ornament" aria-hidden="true">✦</span>
                  <p className="invitation-copy">Amigo secreto &amp; buffet navideño</p>
                  <div className="invitation-date"><CalendarDays size={16} aria-hidden="true"/><span>24 DICIEMBRE · EJEMPLO</span></div>
                  <div className="invitation-rule" aria-hidden="true"/>
                  <div className="invitation-details">
                    <span><Gift size={16}/> Regalos</span><span><UtensilsCrossed size={16}/> Buffet</span>
                  </div>
                </div>
              </div>
              <div className="invitation-seal" aria-hidden="true"><Sparkles size={23} strokeWidth={1.4}/></div>
            </div>
          </div>
        </section>

        <section className="cta-section" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta-panel" data-festive-reveal="">
              <span className="section-kicker">03 / LA NOCHE EMPIEZA AQUÍ</span>
              <h2 id="cta-title">Hagamos que esta Navidad <em>se recuerde.</em></h2>
              <p>Prepara la celebración, reúne a tu gente y disfruta cada sorpresa.</p>
              <Link href="/organizar" className="cinematic-pill cinematic-pill-white">Crear mi celebración <ArrowUpRight size={16}/></Link>
              <span className="cta-subtext">Versión interactiva de demostración</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

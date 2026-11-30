import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronRight,
  Gift, Heart, LockKeyhole, MailOpen, ShieldCheck, Sparkles,
  TreePine, UtensilsCrossed, UsersRound,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ChristmasFoilCard } from "@/components/christmas-foil-card";
import { FestiveAtmosphere } from "@/components/festive-atmosphere";
import { FestiveScrollReveal } from "@/components/festive-scroll-reveal";

const steps = [
  { number: "01", icon: UsersRound, title: "Reúne a los tuyos", detail: "Crea tu evento y envía una invitación para que todos participen." },
  { number: "02", icon: Gift, title: "Comparte tus deseos", detail: "Cada persona prepara su lista de regalos para inspirar a su amigo secreto." },
  { number: "03", icon: UtensilsCrossed, title: "Celebra sin complicaciones", detail: "Descubre tu asignación y qué plato te toca llevar al buffet." },
];

const benefits = [
  { icon: LockKeyhole, title: "Un secreto bien guardado", description: "Cada participante descubre únicamente a quién le toca regalar." },
  { icon: Heart, title: "Regalos con intención", description: "Listas de deseos para elegir detalles que realmente ilusionen." },
  { icon: UtensilsCrossed, title: "Una mesa para todos", description: "Platos distribuidos por cantidad, para evitar duplicaciones." },
  { icon: ShieldCheck, title: "Todo bajo control", description: "Un espacio para organizar invitados, asignaciones y confirmaciones." },
];

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <FestiveScrollReveal />
        <section className="hero" aria-labelledby="hero-title">
          <FestiveAtmosphere />
          <div className="hero-aura" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"/> UNA NAVIDAD PARA RECORDAR <span className="eyebrow-line"/></div>
              <h1 id="hero-title">Los mejores regalos <em>se comparten.</em></h1>
              <p>
                El amigo secreto, los detalles que deseas y cada plato del buffet.
                Todo preparado en un solo lugar, para que solo te preocupes por celebrar.
              </p>
              <div className="hero-actions">
                <Link className="button button-gold festive-snow-button" href="/organizar">
                  Organizar mi Navidad <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <Link className="button button-outline" href="/participar">
                  Explorar la experiencia <ArrowRight size={17} aria-hidden="true"/>
                </Link>
              </div>
              <div className="hero-proof" aria-label="Funciones principales">
                <span><Check size={16} aria-hidden="true"/> Sorteo privado</span>
                <span className="hero-proof-divider"/>
                <span><Check size={16} aria-hidden="true"/> Listas de deseos</span>
                <span className="hero-proof-divider"/>
                <span><Check size={16} aria-hidden="true"/> Buffet organizado</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-visual-halo" aria-hidden="true"/>
              <div className="hero-visual-outline" aria-hidden="true"/>
              <ChristmasFoilCard />
              <div className="floating-tag floating-tag-top">
                <span className="tag-icon"><Gift size={19} strokeWidth={1.65}/></span>
                <span><strong>Amigo secreto</strong><small>Tu sorpresa, solo para ti</small></span>
              </div>
              <div className="floating-tag floating-tag-bottom">
                <span className="tag-icon"><UtensilsCrossed size={19} strokeWidth={1.65}/></span>
                <span><strong>Buffet compartido</strong><small>Cada invitado aporta algo</small></span>
              </div>
            </div>
          </div>
          <div className="hero-bottom-curve" aria-hidden="true"/>
        </section>

        <section id="como-funciona" className="how-section section-padding" aria-labelledby="how-title">
          <div className="container">
            <div className="section-heading" data-festive-reveal="">
              <span className="section-kicker">01 / UNA EXPERIENCIA SENCILLA</span>
              <h2 id="how-title">Todo empieza con <em>una invitación.</em></h2>
              <p>Tres momentos sencillos para convertir la organización en parte de la ilusión.</p>
            </div>
            <div className="steps-grid">
              {steps.map(({ number, icon: Icon, title, detail }) => (
                <article className="step-card" key={number} data-festive-reveal="">
                  <div className="step-number">{number}</div>
                  <div className="step-icon"><Icon size={28} strokeWidth={1.55} aria-hidden="true"/></div>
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
              <span className="section-kicker">02 / UNA NAVIDAD MEJOR ORGANIZADA</span>
              <h2 id="features-title">La magia está <em>en los detalles.</em></h2>
              <p>Un sitio pensado para que tu reunión se sienta especial desde la primera invitación hasta el último regalo.</p>
              <div className="feature-list">
                {benefits.map(({ icon: Icon, title, description }) => (
                  <div className="feature-list-item" key={title}>
                    <span className="feature-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true"/></span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="feature-art" data-festive-reveal="" aria-label="Vista conceptual de una invitación navideña elegante">
              <div className="invitation-orbit" aria-hidden="true"/>
              <div className="invitation-sheet">
                <div className="invitation-sheet-inner">
                  <TreePine className="invitation-tree" size={42} strokeWidth={1.05} aria-hidden="true" />
                  <p className="invitation-kicker">ESTÁS INVITADO</p>
                  <h3>Una noche <em>para compartir.</em></h3>
                  <span className="invitation-ornament" aria-hidden="true">✦</span>
                  <p className="invitation-copy">Amigo secreto &amp; buffet navideño</p>
                  <div className="invitation-date"><CalendarDays size={16} aria-hidden="true"/><span>24 DICIEMBRE · EJEMPLO</span></div>
                  <div className="invitation-rule" aria-hidden="true"/>
                  <div className="invitation-details">
                    <span><Gift size={16}/> Regalos</span>
                    <span><UtensilsCrossed size={16}/> Buffet</span>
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
              <span className="cta-flourish" aria-hidden="true"><Sparkles size={24} strokeWidth={1.2}/></span>
              <span className="section-kicker">EL MEJOR MOMENTO ES JUNTOS</span>
              <h2 id="cta-title">Haz que esta Navidad <em>sea inolvidable.</em></h2>
              <p>Crea tu celebración y empieza a organizar cada sorpresa con calma.</p>
              <Link href="/organizar" className="button button-gold festive-snow-button">
                Crear mi celebración <ArrowUpRight size={17} aria-hidden="true"/>
              </Link>
              <span className="cta-subtext">Versión interactiva de demostración</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, CalendarDays, Check, CookingPot, Gift, Heart,
  LockKeyhole, ShieldCheck, Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PresentReveal } from "@/components/present-reveal";
import { CinematicTypewriter } from "@/components/cinematic-ui";

export default function Participate() {
  const [revealed, setRevealed] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [wishes, setWishes] = useState("Audífonos Bluetooth, una taza bonita o un libro.");
  const [saved, setSaved] = useState(false);

  return (
    <div className="site-shell app-page cinematic-app">
      <SiteHeader />
      <main className="container dashboard-main">
        <Link href="/" className="back-link"><ArrowLeft size={16}/> Volver al inicio</Link>
        <div className="dashboard-header cinematic-page-heading">
          <div>
            <p className="cinematic-blurred-intro">Hola, Andrea, qué bueno verte.<br/>La sorpresa está por empezar.</p>
            <span className="eyebrow eyebrow-dark">TU EXPERIENCIA / VISTA DE EJEMPLO</span>
            <h1>La ilusión también <em>se comparte.</em></h1>
            <CinematicTypewriter text="Un regalo por descubrir, una mesa por compartir y una lista de deseos que es muy tuya." compact speed={26} startDelay={300}/>
          </div>
          <span className="demo-badge"><ShieldCheck size={15}/> Demostración sin guardado</span>
        </div>
        <div className="event-ribbon">
          <span><CalendarDays size={18}/> NAVIDAD EN FAMILIA</span>
          <span>24 diciembre · Evento de muestra</span>
        </div>
        <div className="dashboard-grid">
          <article className="dashboard-card secret-card">
            <div className="card-head">
              <span className="circle-icon rose"><Gift size={22} strokeWidth={1.7}/></span>
              <span className="demo-pill"><LockKeyhole size={12}/> Privado</span>
            </div>
            <h2>Mi amigo secreto</h2>
            <p>Descubre a quién sorprenderás esta Navidad.</p>
            <PresentReveal opened={revealed}/>
            <button
              className="button button-dark full-width"
              type="button"
              aria-expanded={revealed}
              onClick={() => setRevealed((current) => !current)}
            >
              {revealed ? "Ocultar resultado" : "Revelar mi amigo secreto"} <Sparkles size={16}/>
            </button>
          </article>
          <article className="dashboard-card">
            <div className="card-head">
              <span className="circle-icon green"><CookingPot size={22} strokeWidth={1.7}/></span>
              <span className="status-pill" data-confirmed={confirmed}>{confirmed ? "Confirmado" : "Por confirmar"}</span>
            </div>
            <h2>Mi aporte al buffet</h2>
            <p>Cada plato aporta algo especial a nuestra mesa.</p>
            <div className="buffet-item">
              <span className="buffet-item-icon"><CookingPot size={25} strokeWidth={1.5}/></span>
              <div><strong>Arroz árabe</strong><small>8 porciones · Acompañamiento</small></div>
            </div>
            <button
              type="button"
              className={confirmed ? "button button-success full-width" : "button button-outline-dark full-width"}
              aria-pressed={confirmed}
              onClick={() => setConfirmed((current) => !current)}
            >
              <Check size={17}/> {confirmed ? "Aporte confirmado" : "Confirmar mi aporte"}
            </button>
          </article>
          <article className="dashboard-card wishes-card">
            <div className="card-head">
              <span className="circle-icon peach"><Heart size={22} strokeWidth={1.7}/></span>
              <span className="demo-pill">Lista personal</span>
            </div>
            <h2>Mi lista de deseos</h2>
            <p>Una pequeña guía para que tu amigo secreto acierte con su detalle.</p>
            <label htmlFor="wishes" className="input-label">¿Qué te gustaría recibir?</label>
            <textarea
              id="wishes"
              rows={5}
              value={wishes}
              maxLength={500}
              onChange={(event) => { setWishes(event.target.value); setSaved(false); }}
              placeholder="Libros, accesorios, algún detalle especial..."
            />
            <button type="button" className="button button-dark full-width" onClick={() => setSaved(true)}>
              {saved ? "Actualizado en la demostración" : "Actualizar mis deseos"} <Heart size={16}/>
            </button>
            <small className="field-hint">Este formulario es interactivo, pero aún no guarda información.</small>
          </article>
        </div>
        <div className="notice-box">
          <LockKeyhole size={18}/>
          <p><strong>Una experiencia de ejemplo.</strong> Los nombres y asignaciones son ficticios. El sorteo real utilizará acceso privado y almacenamiento seguro.</p>
        </div>
      </main>
      <SiteFooter/>
    </div>
  );
}

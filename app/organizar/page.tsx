"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, CalendarDays, CheckCircle2, Gift, Plus,
  ShieldCheck, Sparkles, UtensilsCrossed, UsersRound, X,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "@/components/organizer-festive.css";
import { CinematicTypewriter } from "@/components/cinematic-ui";

import { drawEvent } from "@/components/event-draw.mjs";

const initialPeople = ["Andrea", "María", "Carlos", "Lucía", "Pedro", "Valeria"];
const sampleDishes = ["Arroz árabe", "Chancho al horno", "Ensalada navideña", "Bebidas", "Panetón", "Puré de manzana"];

export default function Organize() {
  const [eventName, setEventName] = useState("Navidad entre amigos");
  const [budget, setBudget] = useState("50");
  const [date, setDate] = useState("2026-12-24");
  const [people, setPeople] = useState(initialPeople);
  const [newName, setNewName] = useState("");
  const [draw, setDraw] = useState<ReturnType<typeof drawEvent> | null>(null);

  const basicsValid = Boolean(eventName.trim() && date && budget.trim() && Number.isFinite(Number(budget)) && Number(budget) >= 0 && Number(budget) <= 100000);
  const setupSteps = Number(basicsValid) + Number(people.length >= 2) + Number(draw !== null);

  const addParticipant = () => {
    const name = newName.trim();
    if (!name || name.length > 50 || people.some((person) => person.toLocaleLowerCase("es") === name.toLocaleLowerCase("es"))) return;
    setPeople((current) => [...current, name]);
    setNewName("");
    setDraw(null);
  };

  return (
    <div className="site-shell app-page cinematic-app">
      <SiteHeader/>
      <main className="container dashboard-main">
        <Link href="/" className="back-link"><ArrowLeft size={16}/> Volver al inicio</Link>
        <div className="dashboard-header cinematic-page-heading">
          <div>
            <p className="cinematic-blurred-intro">Aquí comienza una noche especial.<br/>Tu celebración, a tu manera.</p>
            <span className="eyebrow eyebrow-dark">EL ANFITRIÓN / VISTA DE EJEMPLO</span>
            <h1>Hagamos algo <em>memorable.</em></h1>
            <CinematicTypewriter text="Una fecha, tus invitados y las sorpresas por organizar. Todo comienza aquí." compact speed={26} startDelay={300}/>
          </div>
          <span className="demo-badge"><ShieldCheck size={15}/> Demostración sin guardado</span>
        </div>

        <div className="candy-prep-meter">
          <div className="candy-prep-header">
            <span>Preparación del evento</span>
            <strong>{setupSteps} de 3 pasos</strong>
          </div>
          <div className="candy-prep-track" role="progressbar" aria-label="Progreso de la configuración" aria-valuemin={0} aria-valuemax={3} aria-valuenow={setupSteps}>
            <div className="candy-prep-fill" style={{width: `${setupSteps / 3 * 100}%`}}/>
          </div>
          <p>Completa los datos, reúne participantes y genera un sorteo de prueba.</p>
        </div>

        <div className="organizer-grid">
          <article className="dashboard-card">
            <div className="card-head"><span className="circle-icon green"><CalendarDays size={22} strokeWidth={1.7}/></span><span className="demo-pill">Paso 01</span></div>
            <h2>Detalles de la celebración</h2>
            <p>La información esencial para personalizar tu evento.</p>
            <div className="form-stack">
              <label htmlFor="event-name">Nombre del evento
                <input id="event-name" value={eventName} maxLength={80} onChange={(event) => {setEventName(event.target.value); setDraw(null);}}/>
              </label>
              <label htmlFor="event-date">Fecha
                <input id="event-date" type="date" value={date} onChange={(event) => {setDate(event.target.value); setDraw(null);}}/>
              </label>
              <label htmlFor="gift-budget">Presupuesto del regalo (S/)
                <input id="gift-budget" type="number" min="0" max="100000" value={budget} onChange={(event) => {setBudget(event.target.value); setDraw(null);}}/>
              </label>
            </div>
          </article>

          <article className="dashboard-card">
            <div className="card-head"><span className="circle-icon peach"><UsersRound size={22} strokeWidth={1.7}/></span><span className="status-pill">{people.length} participantes</span></div>
            <h2>Lista de invitados</h2>
            <p>Agrega a las personas que formarán parte de esta celebración.</p>
            <div className="participants-list">
              {people.map((person) => (
                <div className="participant" key={person}>
                  <span className="participant-avatar">{person.charAt(0).toLocaleUpperCase("es")}</span>
                  <span>{person}</span>
                  <button
                    type="button"
                    className="participant-remove"
                    aria-label={`Quitar a ${person}`}
                    onClick={() => {
                      setPeople((current) => current.filter((name) => name !== person));
                      setDraw(null);
                    }}
                  ><X size={16}/></button>
                </div>
              ))}
            </div>
            <div className="add-row">
              <input aria-label="Nombre del nuevo participante" value={newName} maxLength={50} placeholder="Agregar participante" onKeyDown={(event) => {if (event.key === "Enter") addParticipant();}} onChange={(event) => setNewName(event.target.value)}/>
              <button type="button" onClick={addParticipant} aria-label="Agregar participante"><Plus size={20}/></button>
            </div>
          </article>

          <article className="dashboard-card organizer-info">
            <div className="card-head"><span className="circle-icon rose"><Gift size={22} strokeWidth={1.7}/></span></div>
            <h2>Amigo secreto</h2>
            <p>Cada participante recibe un destinatario distinto de sí mismo. El resultado se muestra en esta pantalla de demostración.</p>
            {draw && <details className="demo-draw"><summary>Ver las parejas de prueba</summary>
              <ul>{draw.gifts.map(({ giver, recipient }) => <li key={giver}>{giver} → {recipient}</li>)}</ul>
            </details>}
          </article>

          <article className="dashboard-card organizer-info">
            <div className="card-head"><span className="circle-icon green"><UtensilsCrossed size={22} strokeWidth={1.7}/></span><span className="demo-pill">Menú de ejemplo</span></div>
            <h2>Buffet compartido</h2>
            <p>Los platos de ejemplo se reparten por turnos entre los invitados.</p>
            {draw ? <ul className="demo-draw">{draw.buffet.map(({ dish, participant }) =>
              <li key={dish}>{dish} — {participant}</li>)}</ul> :
              <div className="dish-chips">{sampleDishes.map((dish) => <span key={dish}>{dish}</span>)}</div>}
          </article>
        </div>

        <div className="organizer-action">
          <button
            type="button"
            className="button button-gold"
            onClick={() => setDraw(drawEvent(people, sampleDishes))}
            disabled={!basicsValid || people.length < 2}
          >
             {draw ? "Volver a sortear" : "Generar sorteo de prueba"} <Sparkles size={17}/>
          </button>
          {draw && (
            <p className="preview-success" role="status">
              <CheckCircle2 size={18}/> Sorteo de prueba: {eventName} · {people.length} invitados · S/{budget} · {date}. Usa nombres ficticios para probar esta vista.
            </p>
          )}
        </div>
      </main>
      <SiteFooter/>
    </div>
  );
}

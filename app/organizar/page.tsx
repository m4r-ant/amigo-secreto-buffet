"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, CalendarDays, CheckCircle2, Gift, Plus,
  ShieldCheck, Sparkles, UtensilsCrossed, UsersRound,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "@/components/organizer-festive.css";
import { CinematicTypewriter } from "@/components/cinematic-ui";

const initialPeople = ["Andrea", "María", "Carlos", "Lucía", "Pedro", "Valeria"];
const sampleDishes = ["Arroz árabe", "Chancho al horno", "Ensalada navideña", "Bebidas", "Panetón", "Puré de manzana"];

export default function Organize() {
  const [eventName, setEventName] = useState("Navidad entre amigos");
  const [budget, setBudget] = useState("50");
  const [date, setDate] = useState("2026-12-24");
  const [people, setPeople] = useState(initialPeople);
  const [newName, setNewName] = useState("");
  const [created, setCreated] = useState(false);

  const basicsValid = Boolean(eventName.trim() && date && budget.trim() && Number.isFinite(Number(budget)) && Number(budget) >= 0);
  const setupSteps = Number(basicsValid) + Number(people.length >= 2) + Number(created && basicsValid && people.length >= 2);

  const addParticipant = () => {
    const name = newName.trim();
    if (!name || name.length > 50 || people.some((person) => person.toLocaleLowerCase("es") === name.toLocaleLowerCase("es"))) return;
    setPeople((current) => [...current, name]);
    setNewName("");
    setCreated(false);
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
          <p>Completa los datos, reúne participantes y crea una vista previa.</p>
        </div>

        <div className="organizer-grid">
          <article className="dashboard-card">
            <div className="card-head"><span className="circle-icon green"><CalendarDays size={22} strokeWidth={1.7}/></span><span className="demo-pill">Paso 01</span></div>
            <h2>Detalles de la celebración</h2>
            <p>La información esencial para personalizar tu evento.</p>
            <div className="form-stack">
              <label htmlFor="event-name">Nombre del evento
                <input id="event-name" value={eventName} maxLength={80} onChange={(event) => {setEventName(event.target.value); setCreated(false);}}/>
              </label>
              <label htmlFor="event-date">Fecha
                <input id="event-date" type="date" value={date} onChange={(event) => {setDate(event.target.value); setCreated(false);}}/>
              </label>
              <label htmlFor="gift-budget">Presupuesto del regalo (S/)
                <input id="gift-budget" type="number" min="0" max="100000" value={budget} onChange={(event) => {setBudget(event.target.value); setCreated(false);}}/>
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
                  <CheckCircle2 size={17} aria-label="En la lista"/>
                </div>
              ))}
            </div>
            <div className="add-row">
              <input aria-label="Nombre del nuevo participante" value={newName} maxLength={50} placeholder="Agregar participante" onKeyDown={(event) => {if (event.key === "Enter") addParticipant();}} onChange={(event) => setNewName(event.target.value)}/>
              <button type="button" onClick={addParticipant} aria-label="Agregar participante"><Plus size={20}/></button>
            </div>
          </article>

          <article className="dashboard-card organizer-info">
            <div className="card-head"><span className="circle-icon rose"><Gift size={22} strokeWidth={1.7}/></span><span className="demo-pill">Próximamente</span></div>
            <h2>Amigo secreto</h2>
            <p>El sorteo asignará un destinatario a cada participante. Nadie se regalará a sí mismo y el resultado será privado.</p>
            <div className="info-row"><Gift size={18}/> Los sorteos todavía no están habilitados en la maqueta.</div>
          </article>

          <article className="dashboard-card organizer-info">
            <div className="card-head"><span className="circle-icon green"><UtensilsCrossed size={22} strokeWidth={1.7}/></span><span className="demo-pill">Menú de ejemplo</span></div>
            <h2>Buffet compartido</h2>
            <p>Un menú que más adelante podrás personalizar y repartir entre los participantes.</p>
            <div className="dish-chips">{sampleDishes.map((dish) => <span key={dish}>{dish}</span>)}</div>
          </article>
        </div>

        <div className="organizer-action">
          <button
            type="button"
            className="button button-gold"
            onClick={() => setCreated(true)}
            disabled={!basicsValid || people.length < 2}
          >
            Previsualizar configuración <Sparkles size={17}/>
          </button>
          {created && (
            <p className="preview-success" role="status">
              <CheckCircle2 size={18}/> Vista previa: {eventName} · {people.length} invitados · S/{budget} · {date}. Aún no se creó un evento real.
            </p>
          )}
        </div>
      </main>
      <SiteFooter/>
    </div>
  );
}

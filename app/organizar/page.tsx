"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Users, Gift, UtensilsCrossed, Plus, CheckCircle2, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "@/components/organizer-festive.css";
const starters=["Andrea","María","Carlos","Lucía","Pedro","Valeria"];
const dishes=["Arroz árabe","Chancho al horno","Ensalada navideña","Bebidas","Panetón","Puré de manzana"];
export default function Organize() {
 const [eventName,setEventName]=useState("Navidad entre amigos");
 const [budget,setBudget]=useState("50");
 const [date,setDate]=useState("2026-12-24");
 const [people,setPeople]=useState(starters);
 const [newName,setNewName]=useState("");
 const [created,setCreated]=useState(false);
 const basicsValid = Boolean(eventName.trim() && date && Number.isFinite(Number(budget)) && Number(budget) >= 0);
 const setupSteps = Number(basicsValid) + Number(people.length >= 2) + Number(created && basicsValid && people.length >= 2);
 const addParticipant=()=>{const name=newName.trim();if(name && name.length<=50 && !people.some(p=>p.toLocaleLowerCase()===name.toLocaleLowerCase())){setPeople(old=>[...old,name]);setNewName("");setCreated(false)}};
 return <div className="site-shell app-page"><SiteHeader/><main className="container dashboard-main">
 <Link href="/" className="back-link"><ArrowLeft size={16}/> Volver al inicio</Link>
 <div className="dashboard-header"><div><div className="eyebrow eyebrow-dark"><Sparkles size={13}/> PANEL DEL ORGANIZADOR · DEMO</div><h1>Organiza tu Navidad <span>✨</span></h1><p>Prepara los detalles de tu fiesta. Esta configuración es solo una simulación local.</p></div><span className="demo-badge">Vista demo · Sin datos guardados</span></div>
 <div className="candy-prep-meter"><div className="candy-prep-header"><span>Preparación de la celebración</span><strong>{setupSteps} de 3 pasos</strong></div><div className="candy-prep-track" role="progressbar" aria-label="Avance de la configuración de demostración" aria-valuemin={0} aria-valuemax={3} aria-valuenow={setupSteps}><div className="candy-prep-fill" style={{width:`${setupSteps / 3 * 100}%`}}/></div><p>Completa datos, confirma participantes y previsualiza. Es una simulación sin guardado.</p></div>
 <div className="organizer-grid">
 <article className="dashboard-card"><div className="card-head"><span className="circle-icon green"><CalendarDays size={22}/></span></div><h2>Detalles del evento</h2><p>Personaliza tu próxima celebración.</p>
 <div className="form-stack"><label>Nombre del evento<input value={eventName} maxLength={80} onChange={e=>{setEventName(e.target.value);setCreated(false)}}/></label><label>Fecha del evento<input type="date" value={date} onChange={e=>{setDate(e.target.value);setCreated(false)}}/></label><label>Presupuesto de regalo (S/)<input type="number" min="0" max="100000" value={budget} onChange={e=>{setBudget(e.target.value);setCreated(false)}}/></label></div>
 </article>
 <article className="dashboard-card"><div className="card-head"><span className="circle-icon peach"><Users size={22}/></span><span className="status-pill">{people.length} participantes</span></div><h2>Participantes</h2><p>Agrega personas para visualizar el evento.</p><div className="participants-list">{people.map((p,i)=><div key={i} className="participant"><span className="participant-avatar">{p.charAt(0).toLocaleUpperCase()}</span><span>{p}</span><CheckCircle2 size={16}/></div>)}</div>
 <div className="add-row"><input value={newName} maxLength={50} placeholder="Nombre del participante" onKeyDown={e=>{if(e.key==="Enter")addParticipant()}} onChange={e=>setNewName(e.target.value)}/><button type="button" onClick={addParticipant} aria-label="Agregar participante"><Plus size={20}/></button></div>
 </article>
 <article className="dashboard-card organizer-info"><div className="card-head"><span className="circle-icon rose"><Gift size={22}/></span></div><h2>Sorteo de regalos</h2><p>En la versión funcional cada persona recibirá una asignación privada, sin repetirse ni regalarse a sí misma.</p><div className="info-row"><Gift size={18}/> Sin sorteos reales en la maqueta</div></article>
 <article className="dashboard-card organizer-info"><div className="card-head"><span className="circle-icon green"><UtensilsCrossed size={22}/></span></div><h2>Menú del buffet</h2><p>Lista de ejemplo que podrás personalizar al implementar la administración de platos.</p><div className="dish-chips">{dishes.map(d=><span key={d}>{d}</span>)}</div></article>
 </div>
 <div className="organizer-action"><button type="button" className="button button-gold" onClick={()=>setCreated(true)} disabled={!eventName.trim()||!date||Number(budget)<0||!Number.isFinite(Number(budget))}>Previsualizar configuración <Sparkles size={17}/></button>{created&&<p className="preview-success"><CheckCircle2 size={18}/> Vista previa lista: {eventName} · {people.length} participantes · S/ {budget||"0"} · {date}. Aún no se creó un evento real.</p>}</div>
 </main><SiteFooter/></div>;
}

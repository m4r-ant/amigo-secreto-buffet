"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Gift, Heart, UtensilsCrossed, Check, LockKeyhole, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
export default function Participate() {
 const [revealed,setRevealed]=useState(false);
 const [confirmed,setConfirmed]=useState(false);
 const [wishes,setWishes]=useState("Audífonos Bluetooth, una taza bonita o un libro.");
 const [saved,setSaved]=useState(false);
 return <div className="site-shell app-page"><SiteHeader/><main className="container dashboard-main">
 <Link href="/" className="back-link"><ArrowLeft size={16}/> Volver al inicio</Link>
 <div className="dashboard-header"><div><div className="eyebrow eyebrow-dark"><Sparkles size={13}/> EXPERIENCIA DE EJEMPLO</div><h1>¡Hola, Andrea! <span>🎄</span></h1><p>Tu rincón especial para esta Navidad. Estos son datos ficticios de demostración.</p></div><span className="demo-badge">Vista demo · Sin datos guardados</span></div>
 <div className="dashboard-grid">
 <article className="dashboard-card secret-card"><div className="card-head"><span className="circle-icon rose"><Gift size={22}/></span><span className="demo-pill"><LockKeyhole size={12}/> Privado</span></div><h2>Mi amigo secreto</h2><p>Una sorpresa especial te está esperando...</p>
 {revealed?<div className="reveal-box"><span className="reveal-emoji">🎁</span><span className="tiny-label">EN ESTA DEMOSTRACIÓN TE TOCÓ</span><strong>María Fernández</strong><span>Le gustaría recibir un perfume, audífonos o una mochila.</span></div>:<div className="reveal-placeholder"><span>🎀</span><strong>¿Quién estará detrás del regalo?</strong></div>}
 <button className="button button-dark full-width" type="button" onClick={()=>setRevealed(v=>!v)}>{revealed?"Ocultar resultado":"Descubrir mi amigo secreto"} <Sparkles size={16}/></button></article>
 <article className="dashboard-card"><div className="card-head"><span className="circle-icon green"><UtensilsCrossed size={22}/></span><span className="status-pill">{confirmed?"Confirmado":"Por confirmar"}</span></div><h2>Mi aporte al buffet</h2><p>Esto es lo que llevarás a la celebración.</p><div className="buffet-item"><span>🍚</span><div><strong>Arroz árabe</strong><small>8 porciones · Plato de fondo</small></div></div>
 <button type="button" className={confirmed?"button button-success full-width":"button button-outline-dark full-width"} onClick={()=>setConfirmed(v=>!v)}><Check size={16}/>{confirmed?"Aporte confirmado":"Confirmar que lo llevaré"}</button></article>
 <article className="dashboard-card wishes-card"><div className="card-head"><span className="circle-icon peach"><Heart size={22}/></span></div><h2>Mi lista de deseos</h2><p>Cuéntale a tu amigo secreto qué te haría feliz.</p><label htmlFor="wishes" className="input-label">Ideas para mis regalos</label><textarea id="wishes" rows={5} value={wishes} maxLength={500} onChange={e=>{setWishes(e.target.value);setSaved(false)}} placeholder="Ej.: libros, ropa, dulces favoritos..." /><button type="button" className="button button-dark full-width" onClick={()=>setSaved(true)}>{saved?"Actualizado en esta demostración":"Actualizar mis deseos"} <Heart size={16}/></button><small className="field-hint">No se guardan datos en esta versión.</small></article>
 </div>
 <div className="notice-box"><LockKeyhole size={18}/><p><strong>¡Atención!</strong> Esta es una maqueta interactiva. Los nombres y las asignaciones son ficticios. Los sorteos reales se implementarán con acceso privado y almacenamiento seguro.</p></div>
 </main><SiteFooter/></div>;
}

import type { CSSProperties } from "react";
import "./present-reveal.css";

const confetti = Array.from({ length: 12 }, (_, index) => index);

export function PresentReveal({ opened }: { opened: boolean }) {
  return (
    <div className={`present-reveal ${opened ? "is-open" : ""}`} aria-live="polite" aria-atomic="true">
      <div className="present-reveal-art" aria-hidden="true">
        <span className="present-reveal-halo"/>
        <span className="present-reveal-shadow"/>
        <span className="present-reveal-box"><span className="present-reveal-ribbon"/></span>
        <span className="present-reveal-lid"><span/></span>
        <span className="present-reveal-bow present-reveal-bow-left"/>
        <span className="present-reveal-bow present-reveal-bow-right"/>
        <span className="present-reveal-knot"/>
      </div>
      {opened && (
        <div className="present-reveal-confetti" aria-hidden="true">
          {confetti.map((index) => <i key={index} style={{ "--tx": `${Math.round(Math.cos(index * Math.PI / 6) * 112)}px`, "--ty": `${Math.round(Math.sin(index * Math.PI / 6) * 54 - 23)}px`, animationDelay: `${index * 26}ms` } as CSSProperties}/>)}
        </div>
      )}
      <div className="present-reveal-closed" aria-hidden={opened}>
        <strong>¿Quién estará detrás del regalo?</strong>
      </div>
      {opened && (
        <div className="present-reveal-message">
          <span>EN ESTA DEMOSTRACIÓN TE TOCÓ</span>
          <strong>María Fernández</strong>
          <p>Le gustaría recibir un perfume, audífonos o una mochila.</p>
        </div>
      )}
    </div>
  );
}

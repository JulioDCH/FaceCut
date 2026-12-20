type ConsentDialogProps = {
  open: boolean;
  onResolve: (accepted: boolean) => void;
};

export function ConsentDialog({ open, onResolve }: ConsentDialogProps) {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (open) setAccepted(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onResolve(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onResolve, open]);

  return (
    <div
      className="consent-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      hidden={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onResolve(false);
      }}
    >
      <section className="consent-card">
        <h2 id="consent-title">Antes de usar tu imagen</h2>
        <p>
          Tu foto se utilizará para preparar una recomendación de cortes según
          la forma de tu rostro.
        </p>
        <ul>
          <li>Solo se procesa después de que aceptes.</li>
          <li>Se mantiene en esta sesión y no se guarda ni se envía a un servidor.</li>
          <li>El resultado será orientativo; tú eliges el estilo que prefieras.</li>
        </ul>
        <label className="consent-check">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
          />
          <span>Entiendo y acepto usar mi foto o cámara para este análisis.</span>
        </label>
        <div className="consent-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={() => onResolve(false)}
          >
            Ahora no
          </button>
          <button
            className="button button-primary"
            type="button"
            disabled={!accepted}
            onClick={() => onResolve(true)}
          >
            Continuar
          </button>
        </div>
      </section>
    </div>
  );
}
import { useEffect, useState } from "react";


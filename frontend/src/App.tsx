import { PhotoCapture } from "./components/PhotoCapture";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow">Tu estilo empieza contigo</div>
        <h1 id="hero-title">
          Encuentra el corte que <span>va contigo.</span>
        </h1>
        <p>
          Descubre qué estilos pueden complementar la forma de tu rostro y
          visualiza un nuevo look antes de decidir.
        </p>
        <a className="button button-primary hero-cta" href="#analizar">
          Analizar mi rostro&nbsp; →
        </a>
      </div>
      <div className="hero-art">
        <img
          src="/assets/retrato-facecut.png"
          alt="Retrato frontal de referencia para FaceCut"
        />
        <span className="art-chip chip-top">✦ Recomendado para ti</span>
        <span className="art-chip chip-bottom">Encuentra tu estilo</span>
      </div>
    </section>
  );
}

export function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio">
          <span className="logo" aria-hidden="true">F</span>facecut
        </a>
        <a className="nav-link" href="#analizar">Cómo funciona&nbsp; ↘</a>
      </header>

      <main className="page-shell" id="inicio">
        <Hero />
        <PhotoCapture />
      </main>

      <footer className="site-footer">
        FaceCut · Una recomendación de estilo hecha para ti
      </footer>
    </>
  );
}

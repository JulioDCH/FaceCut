export function BarberAreaPage() {
  return (
    <div className="stack-lg">
      <div className="stack-sm">
        <h1>Agenda del Barbero</h1>
        <p className="muted">
          Área habilitada para barberos y administradores. Aquí vivirán el calendario semanal
          (HU-06) y el historial de cortes por cliente (HU-07).
        </p>
      </div>

      <div className="grid-2">
        <div className="card stack-sm">
          <h3>Calendario semanal</h3>
          <p className="muted">
            Próximamente en Sprint 3: visualiza tus citas de la semana y márcalas como atendidas.
          </p>
        </div>
        <div className="card stack-sm">
          <h3>Historial de clientes</h3>
          <p className="muted">
            Próximamente en Sprint 3: consulta cortes anteriores y notas de preferencia.
          </p>
        </div>
      </div>
    </div>
  );
}

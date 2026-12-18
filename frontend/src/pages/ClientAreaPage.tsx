export function ClientAreaPage() {
  return (
    <div className="stack-lg">
      <div className="stack-sm">
        <h1>Espacio Cliente</h1>
        <p className="muted">
          Área habilitada para clientes y administradores. Aquí vivirán la reserva de citas (HU-04)
          y la recomendación de corte por forma de rostro (HU-09 a HU-12).
        </p>
      </div>

      <div className="grid-2">
        <div className="card stack-sm">
          <h3>Reservar una cita</h3>
          <p className="muted">
            Próximamente en Sprint 2: elige servicio, barbero, fecha y hora disponibles paso a paso.
          </p>
        </div>
        <div className="card stack-sm">
          <h3>Análisis de forma de rostro</h3>
          <p className="muted">
            Próximamente en Sprint 4: usa tu cámara o sube una foto con consentimiento explícito.
          </p>
        </div>
      </div>
    </div>
  );
}

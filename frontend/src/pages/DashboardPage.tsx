import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../api/client";
import { RoleBadge } from "../components/RoleBadge";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types/auth";

interface AreaStatus {
  area: UserRole;
  title: string;
  path: string;
  allowed: boolean | null;
}

export function DashboardPage() {
  const { user, token } = useAuth();
  const [areas, setAreas] = useState<AreaStatus[]>([
    { area: "cliente", title: "Espacio Cliente", path: "/cliente", allowed: null },
    { area: "barbero", title: "Agenda Barbero", path: "/barbero", allowed: null },
    { area: "administrador", title: "Panel Administración", path: "/admin/usuarios", allowed: null },
  ]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    Promise.all(
      (["cliente", "barbero", "administrador"] as UserRole[]).map(async (area) => {
        try {
          await authApi.checkRoleArea(token, area);
          return [area, true] as const;
        } catch {
          return [area, false] as const;
        }
      }),
    ).then((results) => {
      if (cancelled) return;
      const map = Object.fromEntries(results) as Record<UserRole, boolean>;
      setAreas((prev) => prev.map((item) => ({ ...item, allowed: map[item.area] })));
    });

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (!user) return null;

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div className="stack-sm">
          <h1>Hola, {user.full_name}</h1>
          <p className="muted">
            Tu sesión está activa con permisos verificados según tu rol en FaceCut.
          </p>
        </div>
        <RoleBadge role={user.role} />
      </div>

      <div className="grid-2">
        <div className="card stack-sm">
          <h3>Tu perfil</h3>
          <p className="muted">
            <strong>Correo:</strong> {user.email}
          </p>
          <p className="muted">
            <strong>Teléfono:</strong> {user.phone ?? "No registrado"}
          </p>
          <p className="muted">
            <strong>Rol activo:</strong> {user.role}
          </p>
        </div>

        <div className="card stack-sm">
          <h3>Estado de permisos (API)</h3>
          <p className="muted">
            Cada módulo valida tu token JWT y tu rol directamente en el backend.
          </p>
          <div className="stack-sm" style={{ marginTop: "0.35rem" }}>
            {areas.map((item) => (
              <div
                key={item.area}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <span>{item.title}</span>
                <span className="muted" style={{ fontWeight: 600 }}>
                  {item.allowed === null
                    ? "Verificando..."
                    : item.allowed
                      ? "Permitido"
                      : "Restringido (403)"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-3">
        {areas.map((item) => (
          <div key={item.area} className="card stack-md">
            <div className="stack-sm">
              <h3>{item.title}</h3>
              <p className="muted">
                {item.area === "cliente" &&
                  "Reserva de citas y recomendación de corte por forma de rostro."}
                {item.area === "barbero" &&
                  "Calendario semanal de citas e historial de cortes de clientes."}
                {item.area === "administrador" &&
                  "Gestión de usuarios, roles, servicios, barberos y métricas."}
              </p>
            </div>
            <div>
              <Link
                to={item.path}
                className={`btn ${item.allowed ? "btn-primary" : "btn-secondary"} btn-sm`}
              >
                {item.allowed ? "Abrir módulo" : "Probar acceso"}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

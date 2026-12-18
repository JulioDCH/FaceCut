import type { UserRole } from "../types/auth";

const ROLE_LABELS: Record<UserRole, string> = {
  cliente: "Cliente",
  barbero: "Barbero",
  administrador: "Administrador",
};

export function RoleBadge({ role }: { role: UserRole }) {
  return <span className={`badge badge-${role}`}>{ROLE_LABELS[role]}</span>;
}

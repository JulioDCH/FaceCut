import { useEffect, useState } from "react";
import { ApiError, authApi } from "../api/client";
import { RoleBadge } from "../components/RoleBadge";
import { useAuth } from "../context/AuthContext";
import type { User, UserRole } from "../types/auth";

export function AdminUsersPage() {
  const { token, user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [roleFilter, setRoleFilter] = useState<string>("todos");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    authApi
      .listUsers(token)
      .then(setUsers)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "No se pudo cargar la lista de usuarios."),
      )
      .finally(() => setLoading(false));
  }, [token]);

  const handleRoleChange = async (userId: number, newRole: UserRole) => {
    if (!token) return;
    setError(null);
    setFeedback(null);
    try {
      const updated = await authApi.updateUserRole(token, userId, newRole);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      setFeedback(`Rol actualizado para ${updated.full_name} (${updated.role}).`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo actualizar el rol.");
    }
  };

  const filteredUsers =
    roleFilter === "todos" ? users : users.filter((u) => u.role === roleFilter);

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div className="stack-sm">
          <h1>Panel de Administración · Usuarios</h1>
          <p className="muted">
            Gestiona cuentas registradas y asigna permisos según rol (solo administradores).
          </p>
        </div>

        <select
          className="form-select"
          style={{ width: "auto", minWidth: 180 }}
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          aria-label="Filtrar por rol"
        >
          <option value="todos">Todos los roles</option>
          <option value="cliente">Clientes</option>
          <option value="barbero">Barberos</option>
          <option value="administrador">Administradores</option>
        </select>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && <div className="alert alert-success">{feedback}</div>}

      <div className="card">
        {loading ? (
          <p className="muted">Cargando usuarios...</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Rol actual</th>
                  <th>Cambiar rol</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.full_name}</strong>
                      {currentUser?.id === u.id && (
                        <span className="muted" style={{ marginLeft: "0.4rem", fontSize: "0.8rem" }}>
                          (tú)
                        </span>
                      )}
                    </td>
                    <td>{u.email}</td>
                    <td>{u.phone ?? "—"}</td>
                    <td>
                      <RoleBadge role={u.role} />
                    </td>
                    <td>
                      <select
                        className="form-select"
                        style={{ padding: "0.4rem 0.65rem", width: "auto" }}
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                        disabled={currentUser?.id === u.id}
                        aria-label={`Cambiar rol de ${u.full_name}`}
                      >
                        <option value="cliente">Cliente</option>
                        <option value="barbero">Barbero</option>
                        <option value="administrador">Administrador</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

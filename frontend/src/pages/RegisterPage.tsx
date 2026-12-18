import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types/auth";

const ROLES: { value: UserRole; label: string }[] = [
  { value: "cliente", label: "Cliente" },
  { value: "barbero", label: "Barbero" },
  { value: "administrador", label: "Admin" },
];

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("cliente");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register({
        full_name: fullName,
        email,
        phone: phone.trim() || undefined,
        password,
        role,
      });
      navigate("/");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo completar el registro.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand" style={{ marginBottom: "0.35rem" }}>
            <span className="brand-mark">FC</span>
            <span>FaceCut</span>
          </div>
          <h1>Crear cuenta</h1>
          <p className="auth-subtitle">
            Regístrate y elige tu rol para acceder con los permisos correspondientes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="stack-md">
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-field">
            <label className="form-label" htmlFor="reg-name">
              Nombre completo
            </label>
            <input
              id="reg-name"
              type="text"
              className="form-input"
              placeholder="Ej. Julio Chávez"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              minLength={2}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="reg-email">
              Correo electrónico
            </label>
            <input
              id="reg-email"
              type="email"
              className="form-input"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="reg-phone">
              Teléfono (opcional)
            </label>
            <input
              id="reg-phone"
              type="tel"
              className="form-input"
              placeholder="+51 999 888 777"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="reg-password">
              Contraseña (mínimo 8 caracteres)
            </label>
            <input
              id="reg-password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          <div className="form-field">
            <span className="form-label">Tipo de cuenta</span>
            <div className="role-selector" role="radiogroup" aria-label="Rol de usuario">
              {ROLES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  role="radio"
                  aria-checked={role === item.value}
                  className={`role-option${role === item.value ? " selected" : ""}`}
                  onClick={() => setRole(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Registrando..." : "Crear cuenta"}
          </button>
        </form>

        <p className="divider-footer">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </div>
    </div>
  );
}

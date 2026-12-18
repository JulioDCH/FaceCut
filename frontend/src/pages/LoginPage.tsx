import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";

const DEMO_ACCOUNTS = [
  { label: "Cliente", email: "cliente@facecut.demo", password: "FaceCut123!" },
  { label: "Barbero", email: "barbero@facecut.demo", password: "FaceCut123!" },
  { label: "Admin", email: "admin@facecut.demo", password: "FaceCut123!" },
];

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo iniciar sesión.");
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand" style={{ marginBottom: "0.35rem" }}>
            <span className="brand-mark">FC</span>
            <span>FaceCut</span>
          </div>
          <h1>Iniciar sesión</h1>
          <p className="auth-subtitle">
            Accede a tu cuenta de cliente, barbero o administrador.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="stack-md">
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-field">
            <label className="form-label" htmlFor="login-email">
              Correo electrónico
            </label>
            <input
              id="login-email"
              type="email"
              className="form-input"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="login-password">
              Contraseña
            </label>
            <input
              id="login-password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Ingresando..." : "Entrar"}
          </button>
        </form>

        <div className="demo-box">
          <p className="demo-title">Cuentas de prueba</p>
          <div className="demo-buttons">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => fillDemo(acc.email, acc.password)}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <p className="divider-footer">
          ¿Aún no tienes cuenta? <Link to="/register">Crear cuenta</Link>
        </p>
      </div>
    </div>
  );
}

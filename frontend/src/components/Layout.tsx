import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { RoleBadge } from "./RoleBadge";

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark">FC</span>
            <span>FaceCut</span>
          </NavLink>

          {user && (
            <nav className="nav-links" aria-label="Navegación principal">
              <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Inicio
              </NavLink>

              {(user.role === "cliente" || user.role === "administrador") && (
                <NavLink
                  to="/cliente"
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  Espacio Cliente
                </NavLink>
              )}

              {(user.role === "barbero" || user.role === "administrador") && (
                <NavLink
                  to="/barbero"
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  Agenda Barbero
                </NavLink>
              )}

              {user.role === "administrador" && (
                <NavLink
                  to="/admin/usuarios"
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  Panel Admin
                </NavLink>
              )}
            </nav>
          )}

          {user && (
            <div className="topbar-user">
              <RoleBadge role={user.role} />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="main-container">
        <Outlet />
      </main>
    </div>
  );
}

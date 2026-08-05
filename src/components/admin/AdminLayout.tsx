import { Link, NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import { SITE_NAME } from "../../constants/config";
import { logout, useAuth } from "../../hooks/useAuth";
import { LoadingSkeleton } from "../ui/LoadingSkeleton";

const MENU = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/clusters", label: "Cluster & Unit", end: false },
  { to: "/admin/projects", label: "Project", end: false },
];

export function AdminLayout() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return <LoadingSkeleton />;
  if (!session) return <Navigate to="/admin/login" replace />;

  async function handleLogout() {
    await logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-border bg-white">
        <div className="container mx-auto flex flex-wrap items-center gap-4 px-4 py-3">
          <Link to="/admin" className="font-bold text-primary">
            {SITE_NAME} <span className="text-muted">· Admin</span>
          </Link>

          <nav className="flex gap-4">
            {MENU.map((m) => (
              <NavLink
                key={m.to}
                to={m.to}
                end={m.end}
                className={({ isActive }) =>
                  `text-sm font-medium ${isActive ? "text-primary" : "text-muted hover:text-dark"}`
                }
              >
                {m.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="text-sm text-muted hover:text-dark"
            >
              Lihat website ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-cream"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

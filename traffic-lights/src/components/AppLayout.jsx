import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const logoutPending = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (logoutPending.current && location.pathname === "/") {
      logoutPending.current = false;
      logout();
    }
  }, [location.pathname, logout]);

  function handleLogout() {
    logoutPending.current = true;
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen bg-base-200">
      <header className="navbar bg-base-100 shadow-sm">
        <nav
          className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-2 px-4 py-2"
          aria-label="Головна навігація"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "btn btn-primary" : "btn btn-ghost"
            }
          >
            Головна
          </NavLink>
          <NavLink
            to="/traffic-light"
            className={({ isActive }) =>
              isActive ? "btn btn-primary" : "btn btn-ghost"
            }
          >
            Світлофор
          </NavLink>
          <NavLink
            to="/stats"
            className={({ isActive }) =>
              isActive ? "btn btn-primary" : "btn btn-ghost"
            }
          >
            Статистика
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink
                to="/control"
                className={({ isActive }) =>
                  isActive ? "btn btn-primary" : "btn btn-ghost"
                }
              >
                Керування
              </NavLink>
              <NavLink
                to="/f1-traffic-light"
                className={({ isActive }) =>
                  isActive ? "btn btn-primary" : "btn btn-ghost"
                }
              >
                Світлофор F1
              </NavLink>
              <span className="badge badge-outline">{user.name}</span>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleLogout}
              >
                Вийти
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "btn btn-primary" : "btn btn-ghost"
              }
            >
              Увійти
            </NavLink>
          )}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;

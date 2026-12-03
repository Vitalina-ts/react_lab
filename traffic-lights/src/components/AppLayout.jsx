import { NavLink, Outlet } from "react-router";

function AppLayout() {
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
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;

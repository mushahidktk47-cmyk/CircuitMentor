import { NavLink } from "react-router-dom";
import { Zap, BookOpen, ListChecks, LibraryBig, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Explain It", icon: Zap, end: true },
  { to: "/practice", label: "Practice Me", icon: ListChecks },
  { to: "/library", label: "Study Library", icon: LibraryBig },
  { to: "/reference", label: "Reference Sheet", icon: BookOpen },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside
      className="w-full md:w-60 shrink-0 md:h-screen md:sticky md:top-0 flex md:flex-col justify-between border-r"
      style={{ borderColor: "var(--color-line)", background: "var(--color-surface)" }}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-4 md:mb-8">
          <NavLink to="/" end className="flex items-center gap-2 min-w-0">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center shrink-0"
              style={{ background: "var(--color-blue)", boxShadow: "0 0 14px var(--color-blue)" }}
            >
              <Zap size={18} className="text-[#0a0e13]" />
            </div>
            <div className="min-w-0">
              <p className="font-[var(--font-display)] font-semibold leading-none text-sm truncate">
                CIRCUITMENTOR
              </p>
              <p className="font-mono text-[10px] tracking-widest text-[var(--color-gold)]">
                EE BASICS
              </p>
            </div>
          </NavLink>

          {user && (
            <button
              onClick={logout}
              className="md:hidden shrink-0 flex items-center justify-center w-8 h-8 rounded-md border text-[var(--color-muted)] hover:text-[var(--color-danger)] transition-colors"
              style={{ borderColor: "var(--color-line)" }}
              aria-label={user.isAnonymous ? "Guest session — sign out" : "Sign out"}
            >
              <LogOut size={15} />
            </button>
          )}
        </div>

        <nav className="grid grid-cols-4 gap-1 md:flex md:flex-col md:gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col md:flex-row items-center md:gap-2.5 px-1 md:px-3 py-1.5 md:py-2 rounded-md text-[10px] md:text-sm whitespace-nowrap overflow-hidden transition-colors ${
                  isActive
                    ? "bg-[var(--color-surface-2)] text-[var(--color-blue)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-2)]"
                }`
              }
            >
              <Icon size={16} className="shrink-0 mb-0.5 md:mb-0" />
              <span className="truncate max-w-full">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {user && (
        <div className="p-5 hidden md:block">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-full bg-[var(--color-surface-2)] flex items-center justify-center text-xs font-mono">
              {(user.displayName || "G")[0].toUpperCase()}
            </div>
            <p className="text-xs text-[var(--color-muted)] truncate">
              {user.isAnonymous ? "Guest session" : user.displayName || user.email}
            </p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-xs text-[var(--color-muted)] hover:text-[var(--color-danger)] transition-colors"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      )}
    </aside>
  );
}

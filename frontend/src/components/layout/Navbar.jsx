import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logoSvg from '../../assets/logo.svg';

export default function Navbar() {
  const { darkMode, setDarkMode, user, logoutUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'px-space-md py-space-sm transition-colors bg-secondary-container text-on-secondary-container font-label-lg text-label-lg rounded-lg'
      : 'px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant dark:text-slate-300 hover:text-on-surface dark:hover:text-white hover:bg-surface-container dark:hover:bg-slate-800 transition-colors';

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-transparent dark:border-slate-800 transition-colors">
      <div className="h-20 max-w-[1280px] mx-auto px-margin-mobile sm:px-margin flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-lg">
          <Link className="flex items-center gap-space-sm" to="/">
            <img alt="Babana Go" className="h-10 w-auto object-contain rounded-lg" src={logoSvg} />
            <span className="font-headline-sm text-headline-sm font-bold text-slate-dark dark:text-white tracking-tight">
              Babana Go
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-space-xs">
            <NavLink className={navLinkClass} to="/" end>
              Rechercher un trajet
            </NavLink>
            <NavLink className={navLinkClass} to="/conducteur">
              Proposer un trajet
            </NavLink>
            <NavLink className={navLinkClass} to="/reservations">
              Mes réservations
            </NavLink>
            {user?.role === 'ADMIN' ? (
              <NavLink className={navLinkClass} to="/admin">
                Administration
              </NavLink>
            ) : (
              <NavLink className={navLinkClass} to="/admin-login">
                Admin
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-space-md">
          {/* Light / Dark Mode Switch exactly matching code.html */}
          <div
            className="flex items-center bg-surface-container-low dark:bg-slate-800 p-space-xs rounded-full shadow-inner"
            role="group"
            aria-label="Basculer le thème Clair ou Sombre"
          >
            <button
              onClick={() => setDarkMode(false)}
              className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${
                !darkMode
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Mode clair"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">light_mode</span>
            </button>
            <button
              onClick={() => setDarkMode(true)}
              className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${
                darkMode
                  ? 'bg-slate-700 text-vip-yellow shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
              title="Mode sombre"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">dark_mode</span>
            </button>
          </div>

          {!user ? (
            <div className="hidden sm:flex items-center gap-space-sm">
              <Link
                className="px-space-md py-space-sm font-label-lg text-label-lg text-slate-dark dark:text-slate-200 hover:text-primary-container transition-colors"
                to="/auth?mode=login"
              >
                Connexion
              </Link>
              <Link
                className="px-space-lg py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-sm transition-all"
                to="/auth?mode=register"
              >
                Inscription
              </Link>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-space-sm">
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                {user.role === 'ADMIN'
                  ? 'Admin'
                  : user.driverStatus === 'APPROVED'
                  ? 'Conducteur'
                  : 'Passager'}
              </span>
              <button
                onClick={() => {
                  logoutUser();
                  navigate('/');
                }}
                className="px-space-md py-space-sm rounded-lg border border-slate-border dark:border-slate-700 font-label-md text-label-md text-slate-dark dark:text-slate-200 hover:bg-surface-container dark:hover:bg-slate-800"
                type="button"
              >
                Déconnexion
              </button>
            </div>
          )}

          {/* Profile Avatar / Quick link */}
          <Link
            to={user ? '/reservations' : '/auth?mode=login'}
            title={user ? user.fullName : 'Espace utilisateur'}
            className="flex items-center pl-space-xs"
          >
            <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary font-label-lg flex items-center justify-center shadow-sm">
              {user ? user.fullName.slice(0, 2).toUpperCase() : <span className="material-symbols-outlined text-[20px]">person</span>}
            </div>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-dark dark:text-slate-200 hover:bg-surface-container dark:hover:bg-slate-800"
            type="button"
            aria-label="Menu"
          >
            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest dark:bg-slate-900 border-t border-slate-border dark:border-slate-800 px-margin py-space-md space-y-2">
          <NavLink onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg font-label-lg" to="/" end>
            Rechercher un trajet
          </NavLink>
          <NavLink onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg font-label-lg" to="/conducteur">
            Proposer un trajet / Espace Conducteur
          </NavLink>
          <NavLink onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg font-label-lg" to="/reservations">
            Mes réservations & Chat
          </NavLink>
          {user?.role === 'ADMIN' ? (
            <NavLink onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg font-label-lg" to="/admin">
              Administration
            </NavLink>
          ) : (
            <NavLink onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg font-label-lg" to="/admin-login">
              Connexion Administration
            </NavLink>
          )}
          <div className="pt-2 border-t border-slate-border dark:border-slate-800 flex gap-2">
            {!user ? (
              <>
                <Link onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2 rounded-lg border border-slate-border font-label-lg" to="/auth?mode=login">
                  Connexion
                </Link>
                <Link onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2 rounded-lg bg-primary-container text-on-primary font-label-lg" to="/auth?mode=register">
                  Inscription
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  logoutUser();
                  setMobileOpen(false);
                  navigate('/');
                }}
                className="w-full py-2 rounded-lg border border-slate-border font-label-lg"
                type="button"
              >
                Déconnexion ({user.fullName})
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

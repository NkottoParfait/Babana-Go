import { Link } from 'react-router-dom';
import logoSvg from '../../assets/logo.svg';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low dark:bg-slate-900 border-t border-slate-border/40 dark:border-slate-800 mt-space-xl transition-colors">
      <div className="max-w-[1280px] mx-auto px-margin py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-space-xl">
          <div className="space-y-space-sm md:col-span-1">
            <div className="flex items-center gap-space-xs">
              <img alt="Babana Go" className="h-9 w-auto object-contain rounded-lg" src={logoSvg} />
              <span className="font-headline-sm text-headline-sm font-bold text-slate-dark dark:text-white tracking-tight">
                Babana Go
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">
              La solution de covoiturage solidaire, économique et fiable partout au Cameroun pour vos trajets quotidiens et interurbains.
            </p>
            <div className="flex items-center gap-space-xs pt-space-xs text-primary-container dark:text-primary-fixed font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">eco</span>
              <span>Engagé pour une mobilité sûre et accessible</span>
            </div>
          </div>

          <div>
            <h4 className="font-title-md text-title-md text-slate-dark dark:text-white mb-space-md">Plateforme</h4>
            <ul className="space-y-space-sm font-body-md text-body-md text-on-surface-variant dark:text-slate-400">
              <li><Link className="hover:text-primary-container transition-colors" to="/">Rechercher un trajet</Link></li>
              <li><Link className="hover:text-primary-container transition-colors" to="/conducteur">Publier une annonce</Link></li>
              <li><Link className="hover:text-primary-container transition-colors" to="/reservations">Tarifs & Réservations (FCFA)</Link></li>
              <li><Link className="hover:text-primary-container transition-colors" to="/conducteur">Offres VIP & Premium</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-title-md text-title-md text-slate-dark dark:text-white mb-space-md">Communauté</h4>
            <ul className="space-y-space-sm font-body-md text-body-md text-on-surface-variant dark:text-slate-400">
              <li><Link className="hover:text-primary-container transition-colors" to="/">Comment ça marche</Link></li>
              <li><Link className="hover:text-primary-container transition-colors" to="/">Avis vérifiés & Badges VIP</Link></li>
              <li><Link className="hover:text-primary-container transition-colors" to="/reservations">Signaler un litige</Link></li>
              <li><Link className="hover:text-primary-container transition-colors" to="/admin">Espace Administration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-title-md text-title-md text-slate-dark dark:text-white mb-space-md">Légal</h4>
            <ul className="space-y-space-sm font-body-md text-body-md text-on-surface-variant dark:text-slate-400">
              <li><a className="hover:text-primary-container transition-colors" href="#mentions">Mentions légales</a></li>
              <li><a className="hover:text-primary-container transition-colors" href="#cgu">Conditions Générales (CGU)</a></li>
              <li><a className="hover:text-primary-container transition-colors" href="#confidentialite">Politique de confidentialité</a></li>
              <li><a className="hover:text-primary-container transition-colors" href="#cookies">Gestion des cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-space-lg border-t border-slate-border/50 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-space-md text-on-surface-variant dark:text-slate-400 font-body-sm text-body-sm">
          <span>© 2026 Babana Go Cameroun. Tous droits réservés. Mobilité partagée et durable.</span>
          <div className="flex items-center gap-space-lg">
            <span className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[16px] text-primary-container">verified_user</span>
              Orange Money & MTN MoMo
            </span>
            <span className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[16px] text-primary-container">support_agent</span>
              Support 7j/7
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

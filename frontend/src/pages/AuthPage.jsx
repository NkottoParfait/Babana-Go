import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import logoSvg from '../assets/logo.svg';
import api from '../services/api';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(searchParams.get('mode') === 'register' ? 'register' : 'login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = mode === 'register' ? '/auth/register' : '/auth/login';
      const payload = mode === 'register'
        ? { fullName, email, phone, password }
        : { email, password };
      const { data } = await api.post(endpoint, payload);
      loginUser(data.user, data.token);
      const role = data.user.role;
      navigate(role === 'ADMIN' ? '/admin' : role === 'DRIVER' ? '/conducteur' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Impossible de contacter le serveur. Vérifiez que l’API est démarrée.');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-surface-container-lowest dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-border/60 dark:border-slate-700">
        {/* Left Visual Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-dark via-primary to-primary-container text-white p-space-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-space-xl">
              <img src={logoSvg} alt="Babana Go" className="h-10 w-auto bg-white rounded-lg p-1" />
              <span className="font-headline-sm font-bold">Babana Go</span>
            </div>
            <h1 className="font-headline-lg mb-space-md">
              Rejoignez la communauté du covoiturage au Cameroun
            </h1>
            <p className="font-body-md text-white/85">
              Chaque nouveau compte est créé avec le profil <strong>Passager</strong> par défaut pour réserver immédiatement. Vous pourrez ensuite soumettre votre dossier pour devenir <strong>Conducteur vérifié</strong>.
            </p>
          </div>

          <div className="space-y-2 pt-space-xl text-body-sm text-primary-fixed">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Réservation avec acompte sécurisé (OM / MoMo)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Chat intégré avec votre conducteur</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-space-xl lg:p-12">
          <div className="inline-flex bg-surface-container-low dark:bg-slate-900 p-1 rounded-lg mb-space-lg">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`px-4 py-2 rounded-lg font-label-lg transition-all ${
                mode === 'login'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant dark:text-slate-400'
              }`}
            >
              Connexion
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`px-4 py-2 rounded-lg font-label-lg transition-all ${
                mode === 'register'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant dark:text-slate-400'
              }`}
            >
              Inscription
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-space-md">
            {error && (
              <div className="p-3 rounded-lg bg-alert-red/10 text-alert-red font-label-md" role="alert">
                {error}
              </div>
            )}

            {mode === 'register' && (
              <>
                <div>
                  <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Nom complet</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. NKOTTO Parfait"
                    className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Téléphone (WhatsApp / MoMo)</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Adresse e-mail</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.cm"
                className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
              />
            </div>

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Mot de passe</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
              />
            </div>

            {mode === 'register' && (
              <div className="p-3 rounded-lg bg-secondary-container/60 text-on-secondary-fixed font-body-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">person_check</span>
                <span>Votre compte sera créé automatiquement avec le rôle <strong>Passager</strong> par défaut.</span>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 text-red-800 font-body-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-primary hover:bg-primary-container text-on-primary font-headline-sm rounded-lg shadow-md transition-all"
            >
              {mode === 'login' ? 'Se connecter' : 'Créer mon compte Passager'}
            </button>

            {mode === 'login' && (
              <p className="font-body-sm text-on-surface-variant dark:text-slate-400">
                Les administrateurs doivent utiliser la page « Connexion Administration ».
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

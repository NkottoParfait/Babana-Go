import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AdminDashboardPage() {
  const { usersAdmin, setUsersAdmin, reports, setReports } = useApp();
  const [tab, setTab] = useState('drivers');

  const pendingDrivers = usersAdmin.filter((u) => u.driverStatus === 'PENDING');
  const openReports = reports.filter((r) => r.status === 'OPEN');

  const handleValidateDriver = (userId, decision) => {
    setUsersAdmin((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              driverStatus: decision,
              role: decision === 'APPROVED' ? 'DRIVER' : 'PASSENGER',
            }
          : u
      )
    );
  };

  const handleToggleSuspend = (userId) => {
    setUsersAdmin((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, accountStatus: u.accountStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }
          : u
      )
    );
  };

  const handleResolveReport = (reportId, status) => {
    setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
  };

  return (
    <div className="max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl space-y-space-xl">
      <div>
        <span className="font-label-md text-primary dark:text-primary-fixed uppercase">Back-office Babana Go</span>
        <h1 className="font-headline-lg text-slate-dark dark:text-white">Tableau de bord Administrateur</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-md tabular-nums">
        <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-sm border border-slate-border/60 dark:border-slate-700">
          <div className="font-body-sm text-on-surface-variant dark:text-slate-400">Dossiers conducteurs en attente</div>
          <div className="font-headline-lg text-vip-yellow font-bold mt-1">{pendingDrivers.length}</div>
        </div>
        <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-sm border border-slate-border/60 dark:border-slate-700">
          <div className="font-body-sm text-on-surface-variant dark:text-slate-400">Comptes utilisateurs</div>
          <div className="font-headline-lg text-slate-dark dark:text-white font-bold mt-1">{usersAdmin.length}</div>
        </div>
        <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-sm border border-slate-border/60 dark:border-slate-700">
          <div className="font-body-sm text-on-surface-variant dark:text-slate-400">Litiges / Signalements ouverts</div>
          <div className="font-headline-lg text-alert-red font-bold mt-1">{openReports.length}</div>
        </div>
        <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-sm border border-slate-border/60 dark:border-slate-700">
          <div className="font-body-sm text-on-surface-variant dark:text-slate-400">Conducteurs VIP / Premium</div>
          <div className="font-headline-lg text-primary dark:text-primary-fixed font-bold mt-1">
            {usersAdmin.filter((u) => u.subscriptionTier !== 'FREE').length}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('drivers')}
          className={`px-4 py-2 rounded-lg font-label-lg ${
            tab === 'drivers' ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest dark:bg-slate-800'
          }`}
        >
          1. Validation Conducteurs ({pendingDrivers.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('users')}
          className={`px-4 py-2 rounded-lg font-label-lg ${
            tab === 'users' ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest dark:bg-slate-800'
          }`}
        >
          2. Gestion des Comptes ({usersAdmin.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('reports')}
          className={`px-4 py-2 rounded-lg font-label-lg ${
            tab === 'reports' ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest dark:bg-slate-800'
          }`}
        >
          3. Signalements & Litiges ({reports.length})
        </button>
      </div>

      {/* Tab 1: Validation Conducteurs */}
      {tab === 'drivers' && (
        <div className="bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-md border border-slate-border/60 dark:border-slate-700 space-y-4">
          <h2 className="font-headline-sm text-slate-dark dark:text-white">Demandes pour devenir Conducteur</h2>
          {pendingDrivers.length === 0 ? (
            <p className="font-body-md text-on-surface-variant dark:text-slate-400">
              Aucune demande conducteur en attente de validation.
            </p>
          ) : (
            pendingDrivers.map((d) => (
              <div key={d.id} className="p-4 rounded-xl bg-surface-container-low dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-title-md text-slate-dark dark:text-white">{d.fullName}</div>
                  <div className="font-body-sm text-on-surface-variant dark:text-slate-400">
                    CNI : {d.cniNumber} • Permis : {d.licenseNumber} • Véhicule : {d.vehicle}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleValidateDriver(d.id, 'APPROVED')}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md"
                  >
                    Valider le conducteur
                  </button>
                  <button
                    type="button"
                    onClick={() => handleValidateDriver(d.id, 'REJECTED')}
                    className="px-4 py-2 rounded-lg bg-alert-red text-white font-label-md"
                  >
                    Refuser
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Gestion des Comptes */}
      {tab === 'users' && (
        <div className="bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-md border border-slate-border/60 dark:border-slate-700 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-border dark:border-slate-700 font-label-md text-on-surface-variant dark:text-slate-400">
                <th className="py-3">Utilisateur</th>
                <th className="py-3">Rôle</th>
                <th className="py-3">Offre</th>
                <th className="py-3">Statut</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-border/50 dark:divide-slate-700 font-body-md">
              {usersAdmin.map((u) => (
                <tr key={u.id}>
                  <td className="py-3">
                    <div className="font-semibold text-slate-dark dark:text-white">{u.fullName}</div>
                    <div className="font-body-sm text-on-surface-variant dark:text-slate-400">{u.email} • {u.phone}</div>
                  </td>
                  <td className="py-3">{u.role}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-0.5 rounded-full font-label-sm ${u.subscriptionTier === 'VIP' ? 'bg-vip-yellow text-slate-dark font-bold' : 'bg-surface-container dark:bg-slate-700'}`}>
                      {u.subscriptionTier}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-0.5 rounded-full font-label-sm ${u.accountStatus === 'ACTIVE' ? 'bg-primary-fixed text-on-primary-fixed' : 'bg-alert-red/15 text-alert-red'}`}>
                      {u.accountStatus === 'ACTIVE' ? 'Actif' : 'Suspendu'}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleToggleSuspend(u.id)}
                      className={`px-3 py-1.5 rounded-lg font-label-md ${
                        u.accountStatus === 'ACTIVE'
                          ? 'bg-alert-red/10 text-alert-red'
                          : 'bg-primary text-on-primary'
                      }`}
                    >
                      {u.accountStatus === 'ACTIVE' ? 'Suspendre' : 'Réactiver'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Signalements & Litiges */}
      {tab === 'reports' && (
        <div className="bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-md border border-slate-border/60 dark:border-slate-700 space-y-4">
          <h2 className="font-headline-sm text-slate-dark dark:text-white">Litiges et signalements utilisateurs</h2>
          {reports.map((r) => (
            <div key={r.id} className="p-4 rounded-xl bg-surface-container-low dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-title-md text-slate-dark dark:text-white">{r.reason}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-label-sm ${r.status === 'OPEN' ? 'bg-alert-red/15 text-alert-red' : 'bg-primary-fixed text-on-primary-fixed'}`}>
                    {r.status === 'OPEN' ? 'Ouvert' : 'Clôturé'}
                  </span>
                </div>
                <div className="font-body-sm text-on-surface-variant dark:text-slate-400">
                  Par {r.reporterName} contre <strong>{r.reportedName}</strong> • Trajet : {r.tripRoute} ({r.createdAt})
                </div>
                <p className="font-body-md mt-1">{r.description}</p>
              </div>
              {r.status === 'OPEN' && (
                <button
                  type="button"
                  onClick={() => handleResolveReport(r.id, 'RESOLVED')}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md shrink-0"
                >
                  Clôturer le litige
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

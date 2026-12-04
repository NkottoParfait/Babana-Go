import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function TripDetailsPage() {
  const { id } = useParams();
  const { trips, user, addBooking } = useApp();
  const navigate = useNavigate();

  const trip = trips.find((t) => t.id === id) || trips[0];
  const [seats, setSeats] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('MTN MoMo');
  const [pickupNote, setPickupNote] = useState('');
  const [guestPrompt, setGuestPrompt] = useState(false);
  const [bookingError, setBookingError] = useState('');

  if (!trip) return null;

  const totalFcfa = trip.priceFcfa * seats;
  const depositFcfa = Math.round((totalFcfa * trip.depositPercent) / 100);
  const remainingFcfa = totalFcfa - depositFcfa;

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingError('');
    if (!user) {
      setGuestPrompt(true);
      return;
    }
    try {
      await addBooking(trip, seats, paymentMethod, pickupNote);
      navigate('/reservations');
    } catch (error) {
      setBookingError(error.response?.data?.message || 'Impossible d’effectuer la réservation.');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400 mb-space-lg">
        <Link className="hover:text-primary dark:hover:text-primary-fixed flex items-center gap-1" to="/">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour aux trajets
        </Link>
        <span>/</span>
        <span className="text-slate-dark dark:text-white font-semibold">
          {trip.departureCity} → {trip.arrivalCity}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* Left 8 columns: Route & Driver */}
        <div className="lg:col-span-8 space-y-space-lg">
          <div className="bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-md border border-slate-border/60 dark:border-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-space-md">
              <div className="flex items-center gap-2">
                {trip.driver.subscriptionTier === 'VIP' && (
                  <span className="px-3 py-1 bg-vip-yellow text-slate-dark font-label-md rounded-full font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      workspace_premium
                    </span>
                    VIP Super Conducteur
                  </span>
                )}
                <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant font-label-sm rounded-full">
                  {trip.departureDate} • {trip.durationLabel}
                </span>
              </div>
              <span className="font-label-md text-primary dark:text-primary-fixed font-bold">
                {trip.availableSeats} place(s) disponible(s)
              </span>
            </div>

            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-slate-dark dark:text-white mb-space-md">
              {trip.departureCity} → {trip.arrivalCity}
            </h1>

            <div className="bg-surface-container-low dark:bg-slate-900 rounded-xl p-space-md space-y-space-md">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary dark:text-primary-fixed mt-0.5">trip_origin</span>
                  <div>
                    <div className="font-title-md text-slate-dark dark:text-white">
                      {trip.departureTime} — {trip.departureCity}
                    </div>
                    <div className="font-body-sm text-on-surface-variant dark:text-slate-400">
                      Point relais : {trip.departurePoint}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-alert-red mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                    location_on
                  </span>
                  <div>
                    <div className="font-title-md text-slate-dark dark:text-white">
                      {trip.arrivalTime} — {trip.arrivalCity}
                    </div>
                    <div className="font-body-sm text-on-surface-variant dark:text-slate-400">
                      Point d'arrivée : {trip.arrivalPoint}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-space-sm border-t border-slate-border/50 dark:border-slate-700 flex flex-wrap gap-4 font-body-sm text-on-surface-variant dark:text-slate-300">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">directions_car</span>
                  {trip.vehicleLabel}
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">bolt</span>
                  {trip.instantBooking ? 'Confirmation instantanée' : 'Validation par le conducteur'}
                </span>
              </div>
            </div>
          </div>

          {/* Driver Card */}
          <div className="bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-md border border-slate-border/60 dark:border-slate-700">
            <h2 className="font-headline-sm text-slate-dark dark:text-white mb-space-md">À propos du conducteur</h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-space-md">
                <div className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container font-headline-md flex items-center justify-center">
                  {trip.driver.initials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-title-md text-slate-dark dark:text-white">{trip.driver.fullName}</span>
                    <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      verified
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-label-md text-on-surface-variant dark:text-slate-400">
                    <span className="material-symbols-outlined text-vip-yellow text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="font-bold text-slate-dark dark:text-white">{trip.driver.ratingAvg}</span>
                    <span>({trip.driver.ratingCount} avis vérifiés)</span>
                  </div>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md">
                CNI & Permis vérifiés
              </span>
            </div>
            <p className="font-body-md text-on-surface-variant dark:text-slate-300 mt-space-md">
              {trip.driver.driverBio}
            </p>
          </div>
        </div>

        {/* Right 4 columns: Sticky Booking Sidebar */}
        <div className="lg:col-span-4 bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-lg border border-slate-border/60 dark:border-slate-700 sticky top-24">
          <div className="flex items-baseline justify-between pb-space-md border-b border-slate-border/50 dark:border-slate-700 tabular-nums">
            <span className="font-body-md text-on-surface-variant dark:text-slate-400">Tarif par place</span>
            <span className="font-headline-lg text-primary dark:text-primary-fixed font-bold">
              {trip.priceFcfa.toLocaleString('fr-FR')} FCFA
            </span>
          </div>

          <form onSubmit={handleBook} className="space-y-space-md mt-space-md">
            {bookingError && (
              <div className="p-3 rounded-lg bg-alert-red/10 text-alert-red font-label-md" role="alert">
                {bookingError}
              </div>
            )}

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Nombre de places</label>
              <select
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
              >
                {Array.from({ length: Math.max(1, trip.availableSeats) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} place{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">
                Moyen de paiement de l'acompte
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
              >
                <option value="MTN MoMo">MTN Mobile Money (MoMo)</option>
                <option value="Orange Money">Orange Money (OM)</option>
              </select>
            </div>

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">
                Précision lieu de rendez-vous (optionnel)
              </label>
              <input
                type="text"
                value={pickupNote}
                onChange={(e) => setPickupNote(e.target.value)}
                placeholder="Ex. Devant la station Total Deïdo"
                className="w-full rounded-lg border border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900 px-3 py-2.5 text-slate-dark dark:text-white"
              />
            </div>

            {/* Deposit Calculation Breakdown */}
            <div className="bg-surface-container-low dark:bg-slate-900 rounded-lg p-space-md space-y-2 tabular-nums">
              <div className="flex justify-between font-body-sm text-on-surface-variant dark:text-slate-400">
                <span>Montant total ({seats} place{seats > 1 ? 's' : ''})</span>
                <span className="font-semibold text-slate-dark dark:text-white">{totalFcfa.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between font-label-md text-primary dark:text-primary-fixed">
                <span>Acompte requis ({trip.depositPercent}%)</span>
                <span className="font-bold">{depositFcfa.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between font-body-sm text-on-surface-variant dark:text-slate-400 pt-1 border-t border-slate-border/40 dark:border-slate-700">
                <span>Solde au départ</span>
                <span>{remainingFcfa.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

            {guestPrompt && !user && (
              <div className="p-space-md rounded-lg bg-vip-yellow/20 border border-vip-yellow text-slate-dark dark:text-white space-y-2">
                <div className="font-label-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">info</span>
                  Compte requis pour réserver
                </div>
                <p className="font-body-sm">
                  Créez gratuitement un compte (rôle <strong>Passager</strong> par défaut) ou connectez-vous pour valider votre acompte et discuter avec le conducteur.
                </p>
                <div className="flex gap-2 pt-1">
                  <Link
                    to="/auth?mode=register"
                    className="flex-1 text-center py-2 rounded-lg bg-primary text-on-primary font-label-md"
                  >
                    Créer mon compte
                  </Link>
                  <Link
                    to="/auth?mode=login"
                    className="flex-1 text-center py-2 rounded-lg border border-slate-dark/30 dark:border-slate-600 font-label-md"
                  >
                    Connexion
                  </Link>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-primary hover:bg-primary-container text-on-primary font-headline-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Réserver ce trajet</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

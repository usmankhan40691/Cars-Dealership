import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaTimes } from 'react-icons/fa';
import { bookingService } from '../services/booking.service';
import { toast } from 'react-toastify';

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    bookingService.getBookings()
      .then(({ data }) => setBookings(data))
      .catch(() => toast.error('Failed to load bookings.'))
      .finally(() => setIsLoading(false));
  }, []);

  const handleCancel = async (id: number) => {
    try {
      await bookingService.cancelBooking(id);
      setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: 'cancelled' } : b));
      toast.success('Booking cancelled.');
    } catch { toast.error('Failed to cancel booking.'); }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white">My Bookings</h1>
          <p className="mt-1 text-slate-400">{bookings.length} test drive bookings</p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                filter === s ? 'bg-blue-600 text-white' : 'border border-white/10 text-slate-400 hover:text-white'
              }`}>
              {s}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-16 text-center">
            <FaCalendarAlt size={40} className="mx-auto mb-4 text-slate-600" />
            <p className="text-lg font-semibold text-white">No bookings found</p>
            <p className="mt-2 text-sm text-slate-400">Book a test drive from any car's detail page</p>
            <Link to="/cars" className="mt-4 inline-block rounded-xl bg-blue-600 px-6 py-2 text-sm font-bold text-white">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((booking) => (
              <motion.div key={booking.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="rounded-2xl border border-white/10 bg-slate-900 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                      <FaCalendarAlt size={18} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="font-bold text-white">{booking.car?.name || 'Car'}</p>
                      <p className="text-sm text-slate-400">{booking.car?.brand}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                          <FaCalendarAlt size={11} /> {booking.booking_date}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock size={11} /> {booking.booking_time}
                        </span>
                      </div>
                      {booking.notes && (
                        <p className="mt-2 text-xs text-slate-500">Note: {booking.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[booking.status] || ''}`}>
                      {booking.status}
                    </span>
                    {['pending', 'confirmed'].includes(booking.status) && (
                      <button onClick={() => handleCancel(booking.id)}
                        className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300">
                        <FaTimes size={10} /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

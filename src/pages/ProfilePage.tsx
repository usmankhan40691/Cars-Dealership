import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaPhone, FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/auth.service';
import { orderService } from '../services/order.service';
import { bookingService } from '../services/booking.service';
import { toast } from 'react-toastify';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-400',
  confirmed: 'bg-blue-500/10 text-blue-400',
  completed: 'bg-emerald-500/10 text-emerald-400',
  cancelled: 'bg-red-500/10 text-red-400',
  processing: 'bg-purple-500/10 text-purple-400',
};

export function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ first_name: user?.first_name || '', last_name: user?.last_name || '', phone: user?.phone || '' });
  const [orders, setOrders] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [tab, setTab] = useState<'orders' | 'bookings'>('orders');

  useEffect(() => {
    orderService.getOrders().then(({ data }) => setOrders(data)).catch(() => {});
    bookingService.getBookings().then(({ data }) => setBookings(data)).catch(() => {});
  }, []);

  const handleSave = async () => {
    try {
      const { data } = await authService.updateProfile(form);
      updateUser(data);
      setEditing(false);
      toast.success('Profile updated!');
    } catch { toast.error('Failed to update profile.'); }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Profile Card */}
          <div className="mb-8 rounded-2xl border border-white/10 bg-slate-900 p-8">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-3xl font-bold text-white">
                  {user?.first_name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{user?.full_name}</h1>
                  <p className="text-slate-400">{user?.email}</p>
                  {user?.is_staff && (
                    <span className="mt-1 inline-block rounded-full bg-blue-500/10 px-3 py-0.5 text-xs font-semibold text-blue-400">
                      Admin
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setEditing((s) => !s)}
                className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5"
              >
                {editing ? <FaTimes size={14} /> : <FaEdit size={14} />}
                {editing ? 'Cancel' : 'Edit'}
              </button>
            </div>

            {editing ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { key: 'first_name', label: 'First Name', icon: FaUser },
                  { key: 'last_name', label: 'Last Name', icon: FaUser },
                  { key: 'phone', label: 'Phone', icon: FaPhone },
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key}>
                    <label className="mb-1 block text-xs text-slate-400">{label}</label>
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                      <Icon size={14} className="text-slate-400" />
                      <input
                        value={(form as any)[key]}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                        className="flex-1 bg-transparent text-sm text-white outline-none"
                      />
                    </div>
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <button onClick={handleSave}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2 text-sm font-bold text-white">
                    <FaSave size={14} /> Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: FaEnvelope, label: 'Email', value: user?.email },
                  { icon: FaPhone, label: 'Phone', value: user?.phone || 'Not set' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3">
                    <Icon size={14} className="text-blue-400" />
                    <div>
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="text-sm text-white">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="mb-6 flex gap-2">
            {(['orders', 'bookings'] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`rounded-xl px-5 py-2 text-sm font-semibold capitalize transition-colors ${
                  tab === t ? 'bg-blue-600 text-white' : 'border border-white/10 text-slate-400 hover:text-white'
                }`}>
                {t}
              </button>
            ))}
          </div>

          {/* Orders */}
          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-12 text-center text-slate-400">
                  No orders yet.
                </div>
              ) : orders.map((order) => (
                <div key={order.id} className="rounded-2xl border border-white/10 bg-slate-900 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">Order #{order.id}</p>
                      <p className="text-sm text-slate-400">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">${Number(order.total_price).toLocaleString()}</p>
                      <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${STATUS_COLORS[order.status] || ''}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bookings */}
          {tab === 'bookings' && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-12 text-center text-slate-400">
                  No bookings yet.
                </div>
              ) : bookings.map((b) => (
                <div key={b.id} className="rounded-2xl border border-white/10 bg-slate-900 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">{b.car?.name}</p>
                      <p className="text-sm text-slate-400">{b.booking_date} at {b.booking_time}</p>
                    </div>
                    <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${STATUS_COLORS[b.status] || ''}`}>
                      {b.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

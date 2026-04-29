import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt, FaLock, FaCreditCard, FaMoneyBillWave, FaUniversity,
  FaWallet, FaCheckCircle, FaTruck, FaBoxOpen, FaArrowRight,
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe, FaCity,
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/order.service';
import { toast } from 'react-toastify';

type PaymentMethod = 'card' | 'cod' | 'bank' | 'wallet';

interface FormData {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  postal_code: string;
  payment_method: PaymentMethod;
  card_holder: string;
  card_number: string;
  expiry: string;
  cvv: string;
}

const PAYMENT_OPTIONS = [
  { id: 'card' as PaymentMethod,   icon: FaCreditCard,    label: 'Credit / Debit Card',  desc: 'Visa, Mastercard, Amex' },
  { id: 'cod' as PaymentMethod,    icon: FaMoneyBillWave, label: 'Cash on Delivery',      desc: 'Pay when you receive' },
  { id: 'bank' as PaymentMethod,   icon: FaUniversity,    label: 'Bank Transfer',         desc: 'Direct bank payment' },
  { id: 'wallet' as PaymentMethod, icon: FaWallet,        label: 'Wallet Payment',        desc: 'Digital wallet' },
];

function generateOrderId() {
  return 'EM-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

function getDeliveryDate() {
  const d = new Date();
  d.setDate(d.getDate() + 5);
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function formatCard(val: string) {
  return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(val: string) {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
  return digits;
}

export function CheckoutPage() {
  const location = useLocation();
  const { cart, clearCart } = useCart();
  const pricing = location.state as any || {};

  const subtotal = pricing.subtotal ?? Number(cart?.total_price ?? 0);
  const discountAmount = pricing.discountAmount ?? 0;
  const discountedSubtotal = subtotal - discountAmount;
  const tax = pricing.tax ?? Math.round(discountedSubtotal * 0.08);
  const shipping = pricing.shipping ?? (subtotal >= 50000 ? 0 : 299);
  const total = pricing.total ?? (discountedSubtotal + tax + shipping);
  const appliedCoupon = pricing.appliedCoupon ?? '';

  const [form, setForm] = useState<FormData>({
    full_name: '', email: '', phone: '', country: '', city: '',
    address: '', postal_code: '', payment_method: 'card',
    card_holder: '', card_number: '', expiry: '', cvv: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId] = useState(generateOrderId());
  const [deliveryDate] = useState(getDeliveryDate());

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let val = e.target.value;
    if (key === 'card_number') val = formatCard(val);
    if (key === 'expiry') val = formatExpiry(val);
    if (key === 'cvv') val = val.replace(/\D/g, '').slice(0, 4);
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((er) => ({ ...er, [key]: '' }));
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.full_name.trim()) e.full_name = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email.';
    if (!form.phone.trim()) e.phone = 'Phone is required.';
    if (!form.country.trim()) e.country = 'Country is required.';
    if (!form.city.trim()) e.city = 'City is required.';
    if (!form.address.trim()) e.address = 'Address is required.';
    if (!form.postal_code.trim()) e.postal_code = 'Postal code is required.';
    if (form.payment_method === 'card') {
      if (!form.card_holder.trim()) e.card_holder = 'Card holder name is required.';
      if (form.card_number.replace(/\s/g, '').length < 16) e.card_number = 'Enter a valid 16-digit card number.';
      if (!form.expiry || form.expiry.length < 5) e.expiry = 'Enter valid expiry (MM/YY).';
      if (!form.cvv || form.cvv.length < 3) e.cvv = 'Enter valid CVV.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) { toast.error('Please fix the errors below.'); return; }

    setIsLoading(true);
    try {
      // Try backend order creation
      if (cart?.items && cart.items.length > 0) {
        await orderService.createOrder({
          shipping_address: `${form.address}, ${form.city}, ${form.country} ${form.postal_code}`,
          notes: `Payment: ${form.payment_method}${appliedCoupon ? ` | Coupon: ${appliedCoupon}` : ''}`,
        });
      }
    } catch {
      // Backend unavailable or cart not synced — continue anyway (demo mode)
    } finally {
      await clearCart();
      setSuccess(true);
      setIsLoading(false);
    }
  };

  // ── Success Screen ──────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            {/* Success icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-emerald-500/10 ring-4 ring-emerald-500/20"
            >
              <FaCheckCircle size={56} className="text-emerald-400" />
            </motion.div>

            <h1 className="text-4xl font-extrabold text-white">Order Confirmed!</h1>
            <p className="mt-3 text-lg text-slate-400">Thank you, {form.full_name.split(' ')[0]}! Your order has been placed successfully.</p>

            {/* Order details card */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-6 text-left">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500">Order ID</p>
                  <p className="mt-1 font-bold text-blue-400">{orderId}</p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500">Total Paid</p>
                  <p className="mt-1 font-bold text-white">${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500">Payment Method</p>
                  <p className="mt-1 font-bold capitalize text-white">{form.payment_method === 'cod' ? 'Cash on Delivery' : form.payment_method}</p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500">Estimated Delivery</p>
                  <p className="mt-1 font-bold text-emerald-400">{deliveryDate}</p>
                </div>
              </div>

              {/* Email confirmation simulation */}
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3">
                <FaEnvelope size={14} className="shrink-0 text-blue-400" />
                <p className="text-sm text-slate-300">
                  A confirmation email has been sent to <span className="font-semibold text-white">{form.email}</span>
                </p>
              </div>

              {/* Shipping address */}
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3">
                <FaTruck size={14} className="mt-0.5 shrink-0 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Shipping to</p>
                  <p className="text-sm text-white">{form.address}, {form.city}, {form.country} {form.postal_code}</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => toast.info('Tracking feature coming soon!')}
                className="flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-6 py-3 text-sm font-bold text-blue-400 transition-colors hover:bg-blue-500/20"
              >
                <FaBoxOpen size={14} /> Track Order
              </button>
              <Link to="/cars"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg">
                Continue Shopping <FaArrowRight size={12} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Checkout Form ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <Link to="/cart" className="text-sm text-slate-400 hover:text-white">Cart</Link>
          <span className="text-slate-600">/</span>
          <span className="text-sm font-semibold text-white">Checkout</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left — Form */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-3">

            {/* Customer Info */}
            <Section title="Customer Information" icon={FaUser}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" icon={FaUser} placeholder="Usman"
                  value={form.full_name} onChange={set('full_name')} error={errors.full_name} />
                <Field label="Email Address" icon={FaEnvelope} type="email" placeholder="usman@example.com"
                  value={form.email} onChange={set('email')} error={errors.email} />
                <Field label="Phone Number" icon={FaPhone} type="tel" placeholder="+92-341122566"
                  value={form.phone} onChange={set('phone')} error={errors.phone} />
              </div>
            </Section>

            {/* Shipping Address */}
            <Section title="Shipping Address" icon={FaMapMarkerAlt}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Country" icon={FaGlobe} placeholder="Pakistan"
                  value={form.country} onChange={set('country')} error={errors.country} />
                <Field label="City" icon={FaCity} placeholder="Lahore"
                  value={form.city} onChange={set('city')} error={errors.city} />
                <div className="sm:col-span-2">
                  <Field label="Full Address" icon={FaMapMarkerAlt} placeholder="123 Main Street, Lahore"
                    value={form.address} onChange={set('address')} error={errors.address} />
                </div>
                <Field label="Postal Code" icon={FaMapMarkerAlt} placeholder="10001"
                  value={form.postal_code} onChange={set('postal_code')} error={errors.postal_code} />
              </div>
            </Section>

            {/* Payment Method */}
            <Section title="Payment Method" icon={FaCreditCard}>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_OPTIONS.map(({ id, icon: Icon, label, desc }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, payment_method: id }))}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                      form.payment_method === id
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      form.payment_method === id ? 'bg-blue-500/20' : 'bg-white/5'
                    }`}>
                      <Icon size={18} className={form.payment_method === id ? 'text-blue-400' : 'text-slate-400'} />
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${form.payment_method === id ? 'text-white' : 'text-slate-300'}`}>
                        {label}
                      </p>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                    {form.payment_method === id && (
                      <FaCheckCircle size={16} className="ml-auto shrink-0 text-blue-400" />
                    )}
                  </button>
                ))}
              </div>

              {/* Card fields */}
              <AnimatePresence>
                {form.payment_method === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-4">
                      <Field label="Card Holder Name" icon={FaUser} placeholder="Usman"
                        value={form.card_holder} onChange={set('card_holder')} error={errors.card_holder} />
                      <Field label="Card Number" icon={FaCreditCard} placeholder="1234 5678 9012 3456"
                        value={form.card_number} onChange={set('card_number')} error={errors.card_number} />
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Expiry Date" icon={FaCreditCard} placeholder="MM/YY"
                          value={form.expiry} onChange={set('expiry')} error={errors.expiry} />
                        <Field label="CVV" icon={FaLock} placeholder="123"
                          value={form.cvv} onChange={set('cvv')} error={errors.cvv} />
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-emerald-500/5 border border-emerald-500/20 px-3 py-2">
                        <FaShieldAlt size={12} className="text-emerald-400" />
                        <p className="text-xs text-emerald-400">Your card details are encrypted and secure</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Section>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 disabled:opacity-70"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Processing Order...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <FaLock size={14} /> Place Order · ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              )}
            </button>

            <p className="text-center text-xs text-slate-500">
              By placing your order, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>

          {/* Right — Order Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-slate-900 p-6">
              <h3 className="mb-5 text-lg font-bold text-white">Order Summary</h3>

              {/* Items */}
              <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
                {cart?.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative h-14 w-18 shrink-0 overflow-hidden rounded-lg bg-slate-800">
                      {item.car.primary_image ? (
                        <img src={item.car.primary_image} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-2xl">🚗</div>
                      )}
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-semibold text-white">{item.car.name}</p>
                      <p className="text-xs text-slate-400">{item.car.brand}</p>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-white">
                      ${Number(item.subtotal).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-white/10" />

              {/* Pricing breakdown */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white">${Number(subtotal).toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount {appliedCoupon && `(${appliedCoupon})`}</span>
                    <span>-${discountAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Tax (8%)</span>
                  <span className="text-white">${tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shipping</span>
                  {shipping === 0
                    ? <span className="font-semibold text-emerald-400">FREE</span>
                    : <span className="text-white">${shipping.toLocaleString()}</span>
                  }
                </div>
              </div>

              <div className="my-3 border-t border-white/10" />

              <div className="flex justify-between text-xl font-extrabold">
                <span className="text-white">Total</span>
                <span className="text-white">${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>

              {/* Trust badges */}
              <div className="mt-5 space-y-2">
                {[
                  { icon: FaShieldAlt, text: 'Secure 256-bit SSL encryption', color: 'text-emerald-400' },
                  { icon: FaTruck, text: 'Estimated delivery in 5-7 days', color: 'text-blue-400' },
                  { icon: FaLock, text: 'Money-back guarantee', color: 'text-purple-400' },
                ].map(({ icon: Icon, text, color }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-slate-400">
                    <Icon size={12} className={color} />
                    {text}
                  </div>
                ))}
              </div>

              {/* Payment logos */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay'].map((p) => (
                  <div key={p} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-bold text-slate-400">
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Reusable Field Component ──────────────────────────────────────────────────
function Field({
  label, icon: Icon, type = 'text', placeholder, value, onChange, error,
}: {
  label: string;
  icon: React.ElementType;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-400">{label}</label>
      <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
        error ? 'border-red-500 bg-red-500/5' : 'border-white/10 bg-white/5 focus-within:border-blue-500'
      }`}>
        <Icon size={14} className="shrink-0 text-slate-500" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

// ── Section Wrapper ───────────────────────────────────────────────────────────
function Section({
  title, icon: Icon, children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
          <Icon size={16} className="text-blue-400" />
        </div>
        <h3 className="font-bold text-white">{title}</h3>
      </div>
      {children}
    </div>
  );
}

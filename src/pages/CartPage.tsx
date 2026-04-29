import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTrash, FaMinus, FaPlus, FaShoppingCart, FaArrowRight,
  FaTag, FaShieldAlt, FaTruck, FaLock,
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const TAX_RATE = 0.08;
const SHIPPING_FEE = 299;
const FREE_SHIPPING_THRESHOLD = 50000;

const COUPONS: Record<string, number> = {
  ELITE10: 0.10,
  SAVE20: 0.20,
  MOTORS15: 0.15,
};

export function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const subtotal = cart?.total_price ?? 0;
  const discountAmount = subtotal * discount;
  const discountedSubtotal = subtotal - discountAmount;
  const tax = discountedSubtotal * TAX_RATE;
  const shipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = discountedSubtotal + tax + shipping;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) { setCouponError('Please enter a coupon code.'); return; }
    if (COUPONS[code]) {
      setDiscount(COUPONS[code]);
      setAppliedCoupon(code);
      setCouponSuccess(`Coupon applied! ${(COUPONS[code] * 100).toFixed(0)}% off`);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code.');
      setCouponSuccess('');
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setAppliedCoupon('');
    setCoupon('');
    setCouponSuccess('');
    setCouponError('');
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-3xl bg-slate-900 mx-auto">
            <FaShoppingCart size={48} className="text-slate-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-white">Your cart is empty</h2>
          <p className="mt-3 text-slate-400">Browse our premium inventory to find your dream car</p>
          <Link to="/cars"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/25">
            Browse Inventory <FaArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-white">Shopping Cart</h1>
          <p className="mt-2 text-slate-400">{cart.total_items} item{cart.total_items !== 1 ? 's' : ''} in your cart</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            <AnimatePresence>
              {cart.items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900"
                >
                  <div className="flex gap-4 p-4">
                    {/* Image */}
                    <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-800">
                      {item.car.primary_image ? (
                        <img src={item.car.primary_image} alt={item.car.name}
                          className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-4xl">🚗</div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
                            {item.car.brand}
                          </p>
                          <p className="truncate font-bold text-white">{item.car.name}</p>
                          <p className="mt-0.5 text-xs text-slate-500 capitalize">
                            {(item.car as any).category_name} · {(item.car as any).year}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="shrink-0 rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        >
                          <FaTrash size={13} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5">
                          <button
                            onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-2 text-slate-400 transition-colors hover:text-white disabled:opacity-30"
                          >
                            <FaMinus size={10} />
                          </button>
                          <span className="min-w-[28px] text-center text-sm font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-2 text-slate-400 transition-colors hover:text-white"
                          >
                            <FaPlus size={10} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-xs text-slate-500">
                            ${Number(item.car.price).toLocaleString()} each
                          </p>
                          <p className="text-lg font-extrabold text-white">
                            ${Number(item.subtotal).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Coupon */}
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
              <div className="flex items-center gap-2 mb-3">
                <FaTag size={14} className="text-blue-400" />
                <h3 className="font-semibold text-white">Coupon Code</h3>
              </div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
                  <div>
                    <p className="text-sm font-bold text-emerald-400">{appliedCoupon}</p>
                    <p className="text-xs text-emerald-400/70">{couponSuccess}</p>
                  </div>
                  <button onClick={removeCoupon} className="text-xs text-red-400 hover:underline">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && applyCoupon()}
                    placeholder="Enter coupon code (e.g. ELITE10)"
                    className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={applyCoupon}
                    className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
                  >
                    Apply
                  </button>
                </div>
              )}
              {couponError && <p className="mt-2 text-xs text-red-400">{couponError}</p>}
              <p className="mt-2 text-xs text-slate-500">Try: ELITE10, SAVE20, MOTORS15</p>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: FaShieldAlt, label: 'Secure Payment', color: 'text-emerald-400' },
                { icon: FaTruck, label: 'Free Delivery', color: 'text-blue-400' },
                { icon: FaLock, label: 'SSL Encrypted', color: 'text-purple-400' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-white/5 bg-slate-900 py-4 text-center">
                  <Icon size={20} className={color} />
                  <span className="text-xs text-slate-400">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h3 className="mb-5 text-lg font-bold text-white">Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal ({cart.total_items} items)</span>
                <span className="text-white">${Number(subtotal).toLocaleString()}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({(discount * 100).toFixed(0)}%)</span>
                  <span>-${discountAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-400">
                <span>Tax (8%)</span>
                <span className="text-white">${tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="text-emerald-400 font-semibold">FREE</span>
                ) : (
                  <span className="text-white">${shipping.toLocaleString()}</span>
                )}
              </div>

              {shipping > 0 && (
                <p className="text-xs text-slate-500">
                  Free shipping on orders over ${FREE_SHIPPING_THRESHOLD.toLocaleString()}
                </p>
              )}
            </div>

            <div className="my-4 border-t border-white/10" />

            <div className="flex justify-between text-lg font-extrabold">
              <span className="text-white">Total</span>
              <span className="text-white">${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>

            <Link
              to="/checkout"
              state={{ subtotal, discountAmount, tax, shipping, total, appliedCoupon, discount }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
            >
              Proceed to Checkout <FaArrowRight size={12} />
            </Link>

            <Link to="/cars" className="mt-3 block text-center text-sm text-slate-400 transition-colors hover:text-white">
              ← Continue Shopping
            </Link>

            {/* Payment icons */}
            <div className="mt-5 flex items-center justify-center gap-3">
              {['VISA', 'MC', 'AMEX', 'PayPal'].map((p) => (
                <div key={p} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-bold text-slate-400">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

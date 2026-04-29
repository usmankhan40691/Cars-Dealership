import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaShoppingCart, FaStar, FaGasPump, FaCogs, FaTachometerAlt } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import type { ApiCar } from '../../context/DealershipContext';

interface Props { car: ApiCar; }

export function CarCard({ car }: Props) {
  const { addToCart, isLoading: cartLoading } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(car.id);

  const originalPrice = Math.round(Number(car.price) * 1.12);
  const discount = Math.round(((originalPrice - Number(car.price)) / originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-blue-600/20 via-purple-600/10 to-cyan-600/20 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 shadow-xl">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

          {car.primary_image ? (
            <img
              src={car.primary_image}
              alt={`${car.brand} ${car.name}`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-slate-800 text-6xl">🚗</div>
          )}

          {/* Category badge */}
          <div className="absolute left-3 top-3 z-20 flex gap-2">
            <span className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
              {car.category_name}
            </span>
            {car.is_featured && (
              <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow">
                Featured
              </span>
            )}
          </div>

          {/* Discount badge */}
          <div className="absolute right-3 top-3 z-20 rounded-full bg-black/60 px-2 py-1 text-xs font-bold text-emerald-400 backdrop-blur-sm">
            -{discount}%
          </div>

          {/* Favorite button */}
          <button
            onClick={() => toggleFavorite(car.id, car)}
            className={`absolute bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
              fav
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40'
                : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
            }`}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <FaHeart size={14} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">{car.brand}</span>
            <div className="flex items-center gap-1">
              <FaStar className="text-amber-400" size={12} />
              <span className="text-xs font-semibold text-white">
                {car.average_rating ? Number(car.average_rating).toFixed(1) : '—'}
              </span>
              <span className="text-xs text-slate-500">({car.review_count ?? 0})</span>
            </div>
          </div>

          <Link to={`/cars/${car.id}`}>
            <h3 className="mb-3 text-lg font-bold text-white transition-colors hover:text-blue-400 line-clamp-1">
              {car.name}
            </h3>
          </Link>

          {/* Specs row */}
          <div className="mb-4 flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-3 py-2">
            <div className="flex flex-col items-center gap-0.5">
              <FaGasPump size={13} className="text-blue-400" />
              <span className="text-[11px] capitalize text-slate-400">{car.fuel_type}</span>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex flex-col items-center gap-0.5">
              <FaTachometerAlt size={13} className="text-blue-400" />
              <span className="text-[11px] text-slate-400">{car.mileage}</span>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex flex-col items-center gap-0.5">
              <FaCogs size={13} className="text-blue-400" />
              <span className="text-[11px] capitalize text-slate-400">{car.transmission}</span>
            </div>
          </div>

          {/* Price + Cart */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 line-through">${originalPrice.toLocaleString()}</p>
              <p className="text-xl font-extrabold text-white">${Number(car.price).toLocaleString()}</p>
            </div>
            <button
              onClick={() => addToCart(car.id, 1, car)}
              disabled={cartLoading}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 disabled:opacity-60"
            >
              <FaShoppingCart size={13} />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Bottom gradient line on hover */}
        <div className="h-0.5 w-full bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    </motion.div>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaShoppingCart, FaTrash, FaStar } from 'react-icons/fa';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  if (favorites.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-slate-900 text-5xl">
          <FaHeart className="text-slate-600" />
        </div>
        <h2 className="text-2xl font-bold text-white">No favorites yet</h2>
        <p className="mt-2 text-slate-400">Save cars you love to find them easily later</p>
        <Link to="/cars" className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-3 text-sm font-bold text-white shadow-lg">
          Browse Cars
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-white">My Favorites</h1>
            <p className="mt-1 text-slate-400">{favorites.length} saved cars</p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map(({ id, car }) => (
            <motion.div key={id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                {car.primary_image ? (
                  <img src={car.primary_image} alt={car.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-800 text-5xl">🚗</div>
                )}
                <button onClick={() => toggleFavorite(car.id)}
                  className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg">
                  <FaTrash size={12} />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-400">{car.brand}</p>
                <Link to={`/cars/${car.id}`}>
                  <h3 className="mt-1 font-bold text-white hover:text-blue-400 transition-colors">{car.name}</h3>
                </Link>
                {car.average_rating !== undefined && (
                  <div className="mt-1 flex items-center gap-1">
                    <FaStar size={11} className="text-amber-400" />
                    <span className="text-xs text-slate-400">{car.average_rating}</span>
                  </div>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-lg font-extrabold text-white">${Number(car.price).toLocaleString()}</p>
                  <button onClick={() => addToCart(car.id, 1, car)}
                    className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-2 text-xs font-bold text-white">
                    <FaShoppingCart size={11} /> Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

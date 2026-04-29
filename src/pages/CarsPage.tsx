import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaTimes, FaSlidersH } from 'react-icons/fa';
import { useDealership } from '../context/DealershipContext';
import { carService } from '../services/car.service';
import { CarCard } from '../components/common/CarCard';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';

const FUEL_TYPES = ['petrol', 'diesel', 'hybrid', 'electric'];
const TRANSMISSIONS = ['automatic', 'manual', 'semi-automatic', 'single-speed'];
const SORT_OPTIONS = [
  { value: '-created_at', label: 'Latest' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A-Z' },
];

export function CarsPage() {
  const { cars, isLoading, error, filters, setFilters, searchTerm, setSearchTerm, totalCount, currentPage, setCurrentPage } = useDealership();
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchTerm);

  useEffect(() => {
    carService.getCategories().then(({ data }) => setCategories(data.results ?? data)).catch(() => {});
  }, []);

  useEffect(() => {
    const uniqueBrands = [...new Set(cars.map((c) => c.brand))].sort();
    setBrands(uniqueBrands);
  }, [cars]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(localSearch);
    setCurrentPage(1);
  };

  const updateFilter = (key: string, value: string | number | undefined) => {
    setFilters({ ...filters, [key]: value || undefined });
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
    setLocalSearch('');
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalCount / 12);
  const hasActiveFilters = Object.keys(filters).some((k) => filters[k as keyof typeof filters]);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-white">Car Inventory</h1>
          <p className="mt-2 text-slate-400">{totalCount} vehicles available</p>
        </div>

        {/* Search + Filter Toggle */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <form onSubmit={handleSearch} className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-4 py-3">
            <FaSearch size={14} className="text-slate-400" />
            <input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search by name, brand..."
              className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
            />
            {localSearch && (
              <button type="button" onClick={() => { setLocalSearch(''); setSearchTerm(''); }}>
                <FaTimes size={12} className="text-slate-400" />
              </button>
            )}
          </form>

          <select
            value={filters.ordering || '-created_at'}
            onChange={(e) => updateFilter('ordering', e.target.value)}
            className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none"
          >
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
              showFilters ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-white/10 bg-slate-900 text-slate-300'
            }`}
          >
            <FaSlidersH size={14} /> Filters
            {hasActiveFilters && <span className="h-2 w-2 rounded-full bg-blue-500" />}
          </button>

          {hasActiveFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-red-400 hover:text-red-300">
              <FaTimes size={12} /> Clear
            </button>
          )}
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 rounded-2xl border border-white/10 bg-slate-900 p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Category */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Category</label>
                <select
                  value={filters.category || ''}
                  onChange={(e) => updateFilter('category', e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
              </div>

              {/* Brand */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Brand</label>
                <select
                  value={filters.brand || ''}
                  onChange={(e) => updateFilter('brand', e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="">All Brands</option>
                  {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              {/* Fuel Type */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Fuel Type</label>
                <select
                  value={filters.fuel_type || ''}
                  onChange={(e) => updateFilter('fuel_type', e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="">All Fuel Types</option>
                  {FUEL_TYPES.map((f) => <option key={f} value={f} className="capitalize">{f}</option>)}
                </select>
              </div>

              {/* Transmission */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Transmission</label>
                <select
                  value={filters.transmission || ''}
                  onChange={(e) => updateFilter('transmission', e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="">All Transmissions</option>
                  {TRANSMISSIONS.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Min Price ($)</label>
                <input
                  type="number"
                  value={filters.min_price || ''}
                  onChange={(e) => updateFilter('min_price', e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="0"
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Max Price ($)</label>
                <input
                  type="number"
                  value={filters.max_price || ''}
                  onChange={(e) => updateFilter('max_price', e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="Any"
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Grid */}
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => <LoadingSkeleton key={i} />)}
          </div>
        ) : cars.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-6xl mb-4">🚗</p>
            <p className="text-xl font-semibold text-white">No cars found</p>
            <p className="mt-2 text-slate-400">Try adjusting your filters</p>
            <button onClick={clearFilters} className="mt-4 rounded-xl bg-blue-600 px-6 py-2 text-sm font-bold text-white">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 disabled:opacity-40 hover:bg-white/5"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = Math.max(1, Math.min(currentPage - 2, totalPages - 4)) + i;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 w-9 rounded-xl text-sm font-semibold transition-colors ${
                    page === currentPage ? 'bg-blue-600 text-white' : 'border border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 disabled:opacity-40 hover:bg-white/5"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

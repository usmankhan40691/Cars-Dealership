import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaShieldAlt, FaStar, FaHeadset, FaCar, FaChevronRight } from 'react-icons/fa';
import { carService } from '../services/car.service';
import { CarCard } from '../components/common/CarCard';
import { useDealership } from '../context/DealershipContext';
import type { ApiCar } from '../context/DealershipContext';
import { localFeatured } from '../data/localCars';

const CATEGORIES = ['All', 'SUV', 'Sedan', 'Hatchback', 'Electric'];

export function HomePage() {
  const { setFilters } = useDealership();
  const [featured, setFeatured] = useState<ApiCar[]>(localFeatured);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    carService.getFeaturedCars()
      .then(({ data }) => {
        const items: ApiCar[] = data.results ?? data;
        if (items.length > 0) {
          // Merge with local images as fallback
          const merged = items.map((apiCar) => {
            if (apiCar.primary_image) return apiCar;
            const localMatch = localFeatured.find((l) => l.name === apiCar.name);
            return { ...apiCar, primary_image: localMatch?.primary_image };
          });
          setFeatured(merged);
        }
        // if empty, keep localFeatured (already set as initial state)
      })
      .catch(() => {}); // keep local data on error
  }, []);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setFilters({});
    } else {
      setFilters({ category: cat.toLowerCase() });
    }
  };

  return (
    <div className="bg-slate-950">
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <video
            autoPlay muted loop playsInline
            className="h-full w-full object-cover opacity-20"
            src="/hero-car.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        {/* Animated orbs */}
        <div className="absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute right-1/3 bottom-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400"
            >
              <FaStar size={12} className="text-amber-400" />
              Premium Car Dealership
            </motion.div>

            <h1 className="text-5xl font-extrabold leading-tight text-white lg:text-7xl">
              Find Your{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Dream Car
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              Explore our premium collection of SUVs, Sedans, Hatchbacks, and Electric vehicles. Every car is handpicked for quality, performance, and value.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/cars"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-blue-500/30 transition-all hover:shadow-blue-500/50">
                Browse Inventory <FaArrowRight size={14} />
              </Link>
              <Link to="/contact"
                className="flex items-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/5">
                Contact Us
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: '500+', label: 'Cars Available' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '4.9★', label: 'Average Rating' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-extrabold text-white">{value}</p>
                  <p className="text-sm text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-y border-white/5 bg-slate-900/50 px-4 py-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-slate-400">Browse by:</span>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to="/cars"
                onClick={() => handleCategoryClick(cat)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                    : 'border border-white/10 text-slate-300 hover:border-blue-500/50 hover:text-white'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-white">Featured Vehicles</h2>
              <p className="mt-2 text-slate-400">Handpicked premium cars just for you</p>
            </div>
            <Link to="/cars" className="flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-blue-300">
              View All <FaChevronRight size={11} />
            </Link>
          </div>

          {featured.length === 0 ? (
            <div className="py-16 text-center text-slate-400">
              <FaCar size={48} className="mx-auto mb-4 opacity-30" />
              <p>No featured cars available yet.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featured.map((car) => <CarCard key={car.id} car={car} />)}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-white/5 px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-white">Why Elite Motors?</h2>
            <p className="mt-3 text-slate-400">Everything you need for a seamless car buying experience</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: FaShieldAlt, title: 'Verified Quality', desc: 'Every vehicle is thoroughly inspected and certified before listing.' },
              { icon: FaStar, title: 'Premium Selection', desc: 'Curated collection of luxury, sports, and everyday vehicles.' },
              { icon: FaHeadset, title: '24/7 Support', desc: 'Our team is always available to help you find the perfect car.' },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-slate-900 p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-12 text-center shadow-2xl shadow-blue-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold text-white">Ready to Find Your Car?</h2>
              <p className="mt-3 text-blue-100">Browse hundreds of premium vehicles and book a test drive today.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link to="/cars"
                  className="rounded-xl bg-white px-8 py-3 text-sm font-bold text-blue-600 shadow-lg transition-all hover:shadow-xl">
                  Browse Inventory
                </Link>
                <Link to="/contact"
                  className="rounded-xl border-2 border-white/40 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-white/10">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden rounded-2xl bg-slate-950">
      <motion.video
        className="h-[88vh] min-h-[620px] w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80"
        initial={{ scale: 1.02 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <source src="/hero-car-pixabay.mp4" type="video/mp4" />
      </motion.video>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/25" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute inset-0 flex flex-col justify-center px-6 text-white md:px-12"
      >
        <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
          Find Your Dream Car
        </h1>
        <p className="mt-4 max-w-xl text-slate-200">
          Elite Motors is an online car platform focused on helping customers buy, sell, and explore vehicles with ease. We provide a curated selection of cars, including budget-friendly options, family vehicles, and high-end models.

          Our platform is designed for modern users who want a convenient, transparent, and efficient way to find the right car. With detailed listings, competitive pricing, and a focus on customer satisfaction, we aim to simplify the entire car-buying process.

          We serve a wide range of customers, from first-time buyers to car enthusiasts, offering solutions tailored to different needs and budgets.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/cars" className="rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950">
            Explore Cars
          </Link>
          <Link to="/cars" className="rounded-lg border border-white/30 px-5 py-3 font-semibold">
            Shop Now
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

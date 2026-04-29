import { FaCar, FaDollarSign, FaShieldAlt, FaTruck } from "react-icons/fa";

export function Features() {
  return (
    <section className="mt-12 rounded-2xl bg-white/80 p-6 shadow-md dark:bg-slate-800/60">
      <h2 className="mb-6 text-2xl font-semibold">Why Elite Motors</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-start gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="rounded-md bg-cyan-500 p-3 text-white">
            <FaCar />
          </div>
          <h3 className="text-lg font-semibold">Curated Selection</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Handpicked vehicles across categories so you find the right match faster.</p>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="rounded-md bg-cyan-500 p-3 text-white">
            <FaDollarSign />
          </div>
          <h3 className="text-lg font-semibold">Flexible Financing</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Competitive rates and tailored plans for all credit profiles.</p>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="rounded-md bg-cyan-500 p-3 text-white">
            <FaShieldAlt />
          </div>
          <h3 className="text-lg font-semibold">Certified Quality</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Every vehicle undergoes a multi-point inspection and detailed report.</p>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="rounded-md bg-cyan-500 p-3 text-white">
            <FaTruck />
          </div>
          <h3 className="text-lg font-semibold">Nationwide Delivery</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Fast, insured delivery to your doorstep with transparent tracking.</p>
        </div>
      </div>
    </section>
  );
}

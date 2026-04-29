import hero from "../../assets/hero.png";

const testimonials = [
  {
    name: "Sophie L.",
    text: "Great experience — transparent pricing and fast delivery. Highly recommended!",
  },
  {
    name: "Marcus P.",
    text: "Helpful support and the inspection report was thorough. Felt confident buying online.",
  },
  {
    name: "Aisha R.",
    text: "Smooth financing process and flexible payment plans. Exceptional service.",
  },
];

export function Testimonials() {
  return (
    <section className="mt-12 rounded-2xl bg-white/80 p-6 shadow-md dark:bg-slate-800/60">
      <h2 className="mb-6 text-2xl font-semibold">What Our Customers Say</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="flex flex-col gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <img src={hero} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">Verified buyer</p>
              </div>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">“{t.text}”</p>
          </div>
        ))}
      </div>
    </section>
  );
}

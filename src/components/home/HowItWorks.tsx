export function HowItWorks() {
  return (
    <section className="mt-12 rounded-2xl bg-slate-50 p-6 dark:bg-slate-900">
      <h2 className="mb-6 text-2xl font-semibold">How It Works</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="flex flex-col items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-white">1</div>
          <h3 className="text-lg font-semibold">Search & Compare</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Filter by category, price, and specs to shortlist vehicles that match your needs.</p>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-white">2</div>
          <h3 className="text-lg font-semibold">Finance & Inspect</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Apply for finance online and book inspection or test drives where available.</p>
        </div>

        <div className="flex flex-col items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-white">3</div>
          <h3 className="text-lg font-semibold">Delivery & Support</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Receive your vehicle with delivery tracking and access dedicated after-sales support.</p>
        </div>
      </div>
    </section>
  );
}

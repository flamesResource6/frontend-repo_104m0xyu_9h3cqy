export default function CategoryChips() {
  const categories = ['New Arrivals', 'Essentials', 'Lifestyle', 'Tech', 'Home']
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} className="rounded-full border border-neutral-200 bg-white/70 px-4 py-2 text-sm hover:bg-neutral-50">
            {c}
          </button>
        ))}
      </div>
    </section>
  )
}

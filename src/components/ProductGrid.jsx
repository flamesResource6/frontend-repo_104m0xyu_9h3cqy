const products = [
  { id: 1, title: 'Minimal Card Holder', price: '$48', image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1200&auto=format&fit=crop' },
  { id: 2, title: 'Soft Leather Wallet', price: '$89', image: 'https://images.unsplash.com/photo-1676276549687-6f51f6e406b0?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxNaW5pbWFsJTIwQ2FyZCUyMEhvbGRlcnxlbnwwfDB8fHwxNzYzNDYwNTM0fDA&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80' },
  { id: 3, title: 'Wireless Earbuds', price: '$129', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop' },
  { id: 4, title: 'Everyday Tote', price: '$72', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop' },
  { id: 5, title: 'Ceramic Mug Set', price: '$36', image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop' },
  { id: 6, title: 'Portable Speaker', price: '$98', image: 'https://images.unsplash.com/photo-1676276549687-6f51f6e406b0?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxNaW5pbWFsJTIwQ2FyZCUyMEhvbGRlcnxlbnwwfDB8fHwxNzYzNDYwNTM0fDA&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80' },
]

export default function ProductGrid() {
  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-medium tracking-tight">Featured</h2>
        <a href="#" className="text-sm text-neutral-600 hover:text-neutral-900">View all</a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <article key={p.id} className="group rounded-2xl overflow-hidden border border-neutral-200 bg-white/70">
            <div className="aspect-square overflow-hidden">
              <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-3">
              <h3 className="text-sm font-medium line-clamp-1">{p.title}</h3>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm text-neutral-600">{p.price}</span>
                <button className="text-sm rounded-full px-3 py-1 border border-neutral-200 hover:bg-neutral-50">Add</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Search, ShoppingCart, Menu } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 bg-white/70 backdrop-blur-md border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-black" aria-hidden />
            <span className="text-lg font-semibold tracking-tight">Pastel</span>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center max-w-md flex-1 mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search products"
                className="w-full rounded-full border border-neutral-200 bg-white/80 pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-50">
              <span>Sign in</span>
            </button>
            <button className="inline-flex items-center rounded-full border border-neutral-200 p-2 hover:bg-neutral-50" aria-label="Cart">
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button className="md:hidden inline-flex items-center rounded-full border border-neutral-200 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile search + links */}
        {open && (
          <div className="pb-4 space-y-3 md:hidden animate-in">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search products"
                className="w-full rounded-full border border-neutral-200 bg-white/80 pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>
            <nav className="flex gap-2">
              {['New', 'Women', 'Men', 'Accessories'].map((item) => (
                <button key={item} className="rounded-full border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-50">
                  {item}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

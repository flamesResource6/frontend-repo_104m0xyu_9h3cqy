export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h4 className="font-medium">Pastel</h4>
          <p className="mt-2 text-sm text-neutral-600 max-w-sm">A calm, minimalist shop experience inspired by modern fintech aesthetics.</p>
        </div>
        <div className="text-sm text-neutral-600 space-y-1">
          <p>Shipping & Returns</p>
          <p>Careers</p>
          <p>Privacy</p>
        </div>
        <div className="text-sm text-neutral-600 space-y-1">
          <p>Help Center</p>
          <p>Contact</p>
          <p>Status</p>
        </div>
      </div>
      <div className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-500">© {new Date().getFullYear()} Pastel, Inc.</div>
    </footer>
  )
}

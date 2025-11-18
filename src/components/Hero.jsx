import Spline from '@splinetool/react-spline'

export default function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[540px] w-full overflow-hidden">
      {/* Spline cover as full-bleed background */}
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/8nsoLg1te84JZcE9/scene.splinecode" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Soft gradient veil to improve text contrast (non-blocking) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900">
            Effortless shopping, refined design
          </h1>
          <p className="mt-4 text-neutral-600 text-base sm:text-lg">
            A minimalist store experience that keeps the focus on what matters: beautiful products and a calm, intuitive flow.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#featured" className="inline-flex items-center rounded-full bg-black text-white px-5 py-2.5 text-sm hover:bg-neutral-800 transition-colors">Shop now</a>
            <a href="#categories" className="inline-flex items-center rounded-full border border-neutral-200 px-5 py-2.5 text-sm hover:bg-neutral-50">Explore</a>
          </div>
        </div>
      </div>
    </section>
  )
}

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryChips from './components/CategoryChips'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-neutral-50 text-neutral-900">
      <Navbar />
      <Hero />
      <CategoryChips />
      <ProductGrid />
      <Footer />
    </div>
  )
}

export default App

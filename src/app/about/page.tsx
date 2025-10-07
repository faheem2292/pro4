import Link from 'next/link'

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-teal-50">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-emerald-700">🌿 EcoTravel</h1>
          <nav className="flex gap-6 items-center">
            <Link href="/" className="text-emerald-800 font-medium hover:text-emerald-600">Home</Link>
            <Link href="/about" className="text-emerald-800 font-medium hover:text-emerald-600">About</Link>
            <Link href="/contact" className="text-emerald-800 font-medium hover:text-emerald-600">Contact</Link>
            <button className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 transition-all">
              Book Now
            </button>
          </nav>
        </div>
      </header>

      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-emerald-900 mb-6">Our Green Mission</h2>
            <p className="text-2xl text-gray-700">Redefining travel for a sustainable future</p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-xl mb-16">
            <h3 className="text-3xl font-bold text-emerald-800 mb-6">Who We Are</h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              EcoTravel was founded by a group of environmental activists and travel enthusiasts who believed that exploring the world shouldn't come at the cost of destroying it. Since 2018, we've been pioneering sustainable tourism that leaves destinations better than we found them.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Today, we're proud to be the leading eco-conscious travel company, having offset over 10,000 tons of CO2 and planted a quarter million trees across the globe. Every journey with us is a step towards a healthier planet.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white">
              <div className="text-5xl mb-4">🌍</div>
              <h4 className="text-2xl font-bold mb-3">Our Vision</h4>
              <p className="text-emerald-50">A world where every traveler becomes a guardian of nature, protecting the beautiful places they visit.</p>
            </div>
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl p-8 text-white">
              <div className="text-5xl mb-4">🎯</div>
              <h4 className="text-2xl font-bold mb-3">Our Mission</h4>
              <p className="text-teal-50">Make sustainable travel accessible, affordable, and unforgettable for everyone around the world.</p>
            </div>
          </div>

          <div className="bg-emerald-100 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-emerald-900 mb-8 text-center">Our Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-700 mb-2">250K</div>
                <div className="text-sm text-gray-700">Trees Planted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-700 mb-2">10K+</div>
                <div className="text-sm text-gray-700">Tons CO2 Offset</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-700 mb-2">50+</div>
                <div className="text-sm text-gray-700">Communities Supported</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-700 mb-2">15K+</div>
                <div className="text-sm text-gray-700">Happy Travelers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-emerald-950 text-white py-12 px-6">
        <div className="container mx-auto text-center">
          <div className="text-3xl font-bold mb-4">🌿 EcoTravel</div>
          <p className="text-emerald-300 mb-6">Travel Responsibly. Live Sustainably.</p>
          <p className="text-emerald-400 text-sm">&copy; 2024 EcoTravel Explorer. Making the world greener, one journey at a time.</p>
        </div>
      </footer>
    </div>
  )
}

export default page
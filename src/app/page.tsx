import Link from 'next/link'
import Image from 'next/image'

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-teal-50">
      {/* Header with different style */}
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

      {/* Hero with Image Background Effect */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block bg-emerald-200 text-emerald-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              ♻️ Sustainable Tourism
            </span>
            <h2 className="text-6xl font-extrabold text-emerald-900 mb-6 leading-tight">
              Explore the World,<br />
              <span className="text-emerald-600">Protect the Planet</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Discover breathtaking destinations while minimizing your carbon footprint. Join us in making travel sustainable and unforgettable.
            </p>
            <div className="flex gap-4">
              <button className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 shadow-lg hover:shadow-xl transition-all">
                Explore Destinations
              </button>
              <button className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold border-2 border-emerald-600 hover:bg-emerald-50 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-emerald-200 to-teal-300 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center text-emerald-900 mb-12">Featured Eco Destinations</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Costa Rica */}
            <div className="group relative overflow-hidden rounded-2xl h-80">
              <Image
                src="/fff.jpg"
                alt="Costa Rica Rainforest"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-2xl font-bold mb-2">Costa Rica Rainforest</h4>
                <p className="text-sm opacity-90">100% Carbon Neutral Trip</p>
              </div>
            </div>
            {/* Card 2: Iceland */}
            <div className="group relative overflow-hidden rounded-2xl h-80">
              <Image
                src="/vvv.jfif"
                alt="Iceland Green Valley"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-2xl font-bold mb-2">Iceland Green Valley</h4>
                <p className="text-sm opacity-90">Renewable Energy Tours</p>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl h-80">
              <Image
                src="/fff.jpeg"
                alt="Norway Fjords"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-2xl font-bold mb-2">Norway Fjords</h4>
                <p className="text-sm opacity-90">Eco-Friendly Cruises</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Different Layout */}
      <section className="py-20 px-6 bg-gradient-to-br from-emerald-100 to-teal-100">
        <div className="container mx-auto max-w-5xl">
          <h3 className="text-4xl font-bold text-emerald-900 mb-16 text-center">Why Travel Green?</h3>
          <div className="space-y-12">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center text-4xl">
                🌱
              </div>
              <div>
                <h4 className="text-2xl font-bold text-emerald-900 mb-2">Carbon Offsetting</h4>
                <p className="text-gray-700 text-lg">Every booking plants 50 trees and offsets your entire trip's carbon emissions automatically.</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-teal-500 rounded-2xl flex items-center justify-center text-4xl">
                🏡
              </div>
              <div>
                <h4 className="text-2xl font-bold text-emerald-900 mb-2">Local Communities</h4>
                <p className="text-gray-700 text-lg">Support indigenous communities with 20% of profits going directly to local conservation efforts.</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center text-4xl">
                ♻️
              </div>
              <div>
                <h4 className="text-2xl font-bold text-emerald-900 mb-2">Zero Waste Travel</h4>
                <p className="text-gray-700 text-lg">All our tours follow strict zero-waste policies with reusable materials and eco-friendly practices.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-emerald-800 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">250K+</div>
              <div className="text-emerald-200">Trees Planted</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-emerald-200">Eco Destinations</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">15K+</div>
              <div className="text-emerald-200">Happy Travelers</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-emerald-200">Carbon Neutral</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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

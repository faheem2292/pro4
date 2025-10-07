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
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-emerald-900 mb-6">Let's Plan Your Adventure</h2>
            <p className="text-xl text-gray-700">Reach out and let's create your perfect eco-friendly journey</p>
          </div>

          {/* Contact Info Cards on Top */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border-2 border-emerald-300 rounded-2xl p-6 text-center hover:border-emerald-500 transition-all">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">📞</div>
              <h4 className="text-lg font-bold text-emerald-900 mb-2">Call Us</h4>
              <p className="text-gray-600 text-sm mb-1">+1 (800) ECO-TRIP</p>
              <p className="text-gray-500 text-xs">Mon-Sat: 8am-8pm EST</p>
            </div>

            <div className="bg-white border-2 border-teal-300 rounded-2xl p-6 text-center hover:border-teal-500 transition-all">
              <div className="w-16 h-16 bg-teal-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">✉️</div>
              <h4 className="text-lg font-bold text-emerald-900 mb-2">Email Us</h4>
              <p className="text-gray-600 text-sm mb-1">hello@ecotravel.com</p>
              <p className="text-gray-500 text-xs">Response within 24hrs</p>
            </div>

            <div className="bg-white border-2 border-green-300 rounded-2xl p-6 text-center hover:border-green-500 transition-all">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">📍</div>
              <h4 className="text-lg font-bold text-emerald-900 mb-2">Visit Office</h4>
              <p className="text-gray-600 text-sm mb-1">456 Green Avenue</p>
              <p className="text-gray-500 text-xs">Portland, OR 97204</p>
            </div>
          </div>

          {/* Contact Form Full Width */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-12">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold text-white mb-8 text-center">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-white/90 backdrop-blur rounded-xl outline-none focus:bg-white transition-all text-gray-800 placeholder-gray-500"
                    placeholder="First Name"
                  />
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-white/90 backdrop-blur rounded-xl outline-none focus:bg-white transition-all text-gray-800 placeholder-gray-500"
                    placeholder="Last Name"
                  />
                </div>
                <input 
                  type="email" 
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur rounded-xl outline-none focus:bg-white transition-all text-gray-800 placeholder-gray-500"
                  placeholder="Email Address"
                />
                <input 
                  type="tel" 
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur rounded-xl outline-none focus:bg-white transition-all text-gray-800 placeholder-gray-500"
                  placeholder="Phone Number (Optional)"
                />
                <textarea 
                  rows={5}
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur rounded-xl outline-none focus:bg-white transition-all text-gray-800 placeholder-gray-500"
                  placeholder="Tell us about your dream eco-adventure..."
                ></textarea>
                <button className="w-full bg-white text-emerald-700 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-lg">
                  Send Message 🌿
                </button>
              </form>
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
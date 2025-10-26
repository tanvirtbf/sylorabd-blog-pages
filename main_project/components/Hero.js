export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Limited Time Offer
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Elevate Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                Presence
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              Experience the power of premium pheromone perfume. Scientifically
              formulated to enhance your natural charisma and attract attention
              effortlessly.
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">৳560</span>
                <span className="text-lg text-gray-400 line-through">
                  ৳1499
                </span>
              </div>
              <div className="bg-red-100 text-red-800 px-3 py-1 rounded-lg font-bold">
                70% OFF
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105">
                Order Now
              </button>
              <button className="border-2 border-gray-300 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:border-gray-400 transition">
                Learn More
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex gap-6 pt-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>Cash on Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-orange-200 rounded-3xl opacity-20 blur-3xl"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm">
              <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🧴</div>
                  <p className="text-gray-600 font-semibold">Sylora Perfume</p>
                  <p className="text-sm text-gray-500">50ML Premium Edition</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

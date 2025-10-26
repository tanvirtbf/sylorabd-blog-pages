export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-gray-900">Sylora</h1>
              <p className="text-xs text-gray-500">Premium Perfume</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            <a
              href="#why-choose"
              className="text-gray-600 hover:text-gray-900 font-medium transition"
            >
              Why Choose
            </a>
            <a
              href="#details"
              className="text-gray-600 hover:text-gray-900 font-medium transition"
            >
              Details
            </a>
            <a
              href="#order"
              className="text-gray-600 hover:text-gray-900 font-medium transition"
            >
              Order
            </a>
          </nav>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition">
            Order Now
          </button>
        </div>
      </div>
    </header>
  );
}

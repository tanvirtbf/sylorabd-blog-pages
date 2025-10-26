export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <div>
                <h3 className="font-bold text-white">Sylora</h3>
                <p className="text-xs text-gray-400">Premium Perfume</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Experience the power of premium pheromone perfume. Enhance your
              natural charisma today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#why-choose"
                  className="hover:text-amber-500 transition"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#details" className="hover:text-amber-500 transition">
                  Product Details
                </a>
              </li>
              <li>
                <a href="#order" className="hover:text-amber-500 transition">
                  Order Now
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-bold text-white mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-amber-500 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a
                  href="tel:+8801540645618"
                  className="hover:text-amber-500 transition"
                >
                  +880 1540 645618
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a
                  href="mailto:info@sylorabd.com"
                  className="hover:text-amber-500 transition"
                >
                  info@sylorabd.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition"
            >
              <span className="text-lg">f</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition"
            >
              <span className="text-lg">𝕏</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition"
            >
              <span className="text-lg">📷</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition"
            >
              <span className="text-lg">▶</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-gray-400">
            <p>&copy; 2024 Sylora. All rights reserved.</p>
            <p className="mt-2">Crafted with ❤️ for your confidence</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

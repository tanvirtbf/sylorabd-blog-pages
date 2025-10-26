export default function ProductDetails() {
  return (
    <section id="details" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Product Details
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Understand how our premium pheromone perfume works to enhance your
            natural appeal
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Description */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                How It Works
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our scientifically formulated pheromone perfume is designed to
                work synergistically with your body's natural chemistry. When
                applied to your skin, it creates a powerful, attractive scent
                profile that enhances your natural pheromones.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The unique blend of premium fragrance notes combined with
                pheromone compounds creates an irresistible aura that draws
                attention and creates positive impressions. Experience the
                confidence boost that comes with smelling absolutely amazing.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="space-y-3">
              <h4 className="text-lg font-bold text-gray-900">Key Benefits:</h4>
              {[
                "Enhances natural attraction",
                "Boosts confidence and self-esteem",
                "Long-lasting fragrance (12+ hours)",
                "Works with your body chemistry",
                "Suitable for all skin types",
                "Premium quality ingredients",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    ✓
                  </span>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Specifications */}
          <div className="space-y-6">
            {/* Product Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 h-64 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🧴</div>
                  <p className="text-gray-700 font-semibold">Sylora Premium</p>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Specifications
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600 font-medium">Volume</span>
                    <span className="text-gray-900 font-bold">50 ML</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600 font-medium">Type</span>
                    <span className="text-gray-900 font-bold">
                      Eau de Parfum
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600 font-medium">Longevity</span>
                    <span className="text-gray-900 font-bold">12+ Hours</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600 font-medium">Skin Type</span>
                    <span className="text-gray-900 font-bold">All Types</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">
                      Ingredients
                    </span>
                    <span className="text-gray-900 font-bold">
                      Natural & Safe
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Usage Tips */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
              <h4 className="font-bold text-gray-900 mb-4">💡 Usage Tips</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Apply to pulse points (wrists, neck, behind ears)</li>
                <li>• Use 2-3 sprays for optimal effect</li>
                <li>• Best applied after shower for maximum impact</li>
                <li>• Reapply as needed throughout the day</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

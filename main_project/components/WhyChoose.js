export default function WhyChoose() {
  const features = [
    {
      icon: "🧪",
      title: "Scientifically Formulated",
      description:
        "Advanced pheromone blend designed to enhance natural attraction",
    },
    {
      icon: "✨",
      title: "Premium Quality",
      description: "Made with the finest ingredients for long-lasting effect",
    },
    {
      icon: "🎯",
      title: "Proven Results",
      description: "Thousands of satisfied customers worldwide",
    },
    {
      icon: "⏱️",
      title: "Long Lasting",
      description: "Effective for up to 12 hours of continuous wear",
    },
    {
      icon: "🌿",
      title: "Natural Ingredients",
      description: "Hypoallergenic formula safe for all skin types",
    },
    {
      icon: "💎",
      title: "Luxury Experience",
      description: "Premium packaging and elegant presentation",
    },
  ];

  return (
    <section id="why-choose" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Sylora?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what makes our perfume the preferred choice for those
            seeking confidence and attraction
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-gray-200 hover:border-amber-500 hover:shadow-lg transition duration-300 bg-white"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Unique Section */}
        <div className="mt-20 bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-12 border border-amber-200">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Makes Sylora Unique?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-2xl">🔬</span>
                <div>
                  <h4 className="font-bold text-gray-900">Advanced Formula</h4>
                  <p className="text-gray-600">
                    Combines pheromones with premium fragrance notes
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-2xl">👥</span>
                <div>
                  <h4 className="font-bold text-gray-900">
                    Trusted by Thousands
                  </h4>
                  <p className="text-gray-600">
                    Join our growing community of satisfied customers
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-2xl">🚚</span>
                <div>
                  <h4 className="font-bold text-gray-900">Fast Delivery</h4>
                  <p className="text-gray-600">
                    Quick and discreet shipping to your doorstep
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-2xl">💰</span>
                <div>
                  <h4 className="font-bold text-gray-900">
                    Money-Back Guarantee
                  </h4>
                  <p className="text-gray-600">
                    Satisfaction guaranteed or your money back
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

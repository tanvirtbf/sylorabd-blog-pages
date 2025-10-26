'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ProductSlider({ selectedProduct, setSelectedProduct }) {
  const products = [
    {
      id: 'female',
      name: 'Sylora for Women',
      price: 580,
      image: '👩',
      description: 'Premium fragrance for women',
      features: ['Long-lasting', 'Elegant scent', 'Premium quality']
    },
    {
      id: 'male',
      name: 'Sylora for Men',
      price: 560,
      image: '👨',
      description: 'Premium fragrance for men',
      features: ['Bold scent', 'Masculine appeal', 'Premium quality']
    },
    {
      id: 'combo',
      name: 'Sylora Premium Combo',
      price: 970,
      image: '💑',
      description: 'Perfect couple package',
      features: ['Both variants', 'Best value', 'Premium quality']
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Premium Products</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose from our exclusive Sylora collection
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="pb-12"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div
                onClick={() => setSelectedProduct(product.id)}
                className={`cursor-pointer transition-all duration-300 h-full ${
                  selectedProduct === product.id
                    ? 'transform scale-105'
                    : 'hover:transform hover:scale-105'
                }`}
              >
                <div
                  className={`rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center transition-all duration-300 ${
                    selectedProduct === product.id
                      ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-2xl'
                      : 'bg-white border-2 border-gray-200 hover:border-amber-500 text-gray-900 shadow-lg'
                  }`}
                >
                  {/* Product Image/Icon */}
                  <div className="text-6xl mb-4">{product.image}</div>

                  {/* Product Name */}
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>

                  {/* Description */}
                  <p
                    className={`text-sm mb-4 ${
                      selectedProduct === product.id
                        ? 'text-amber-100'
                        : 'text-gray-600'
                    }`}
                  >
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6 space-y-2">
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className={`text-sm font-medium ${
                          selectedProduct === product.id
                            ? 'text-amber-100'
                            : 'text-gray-600'
                        }`}
                      >
                        ✓ {feature}
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div
                      className={`text-3xl font-bold ${
                        selectedProduct === product.id
                          ? 'text-white'
                          : 'text-amber-600'
                      }`}
                    >
                      ৳{product.price}
                    </div>
                  </div>

                  {/* Select Button */}
                  <button
                    onClick={() => setSelectedProduct(product.id)}
                    className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      selectedProduct === product.id
                        ? 'bg-white text-amber-600 hover:bg-gray-100'
                        : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:shadow-lg'
                    }`}
                  >
                    {selectedProduct === product.id ? '✓ Selected' : 'Select'}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Info Text */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Swipe or click to select your preferred Sylora product
          </p>
        </div>
      </div>

      {/* Swiper Custom Styles */}
      <style jsx>{`
        :global(.swiper-button-next),
        :global(.swiper-button-prev) {
          color: #f59e0b;
          background: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        :global(.swiper-button-next:hover),
        :global(.swiper-button-prev:hover) {
          background: #f59e0b;
          color: white;
          box-shadow: 0 8px 12px rgba(245, 158, 11, 0.3);
        }

        :global(.swiper-pagination-bullet) {
          background: #d1d5db;
          opacity: 0.7;
        }

        :global(.swiper-pagination-bullet-active) {
          background: #f59e0b;
          opacity: 1;
        }

        :global(.swiper-button-next::after),
        :global(.swiper-button-prev::after) {
          font-size: 20px;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}


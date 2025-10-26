"use client";

import { useState } from "react";

export default function OrderForm({ selectedProduct, setSelectedProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    shipping: "outside-dhaka",
  });

  const products = [
    { id: "female", name: "Sylora for Women", price: 580, image: "👩" },
    { id: "male", name: "Sylora for Men", price: 560, image: "👨" },
    { id: "combo", name: "Sylora Premium Combo", price: 970, image: "💑" },
  ];

  const shippingCosts = {
    "outside-dhaka": 120,
    "inside-dhaka": 60,
  };

  const selectedProductData = products.find((p) => p.id === selectedProduct);
  const shippingCost = shippingCosts[formData.shipping];
  const total = selectedProductData.price + shippingCost;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order submitted:", {
      ...formData,
      product: selectedProduct,
      total,
    });
    alert("Order submitted successfully! We will contact you soon.");
  };

  return (
    <section id="order" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Place Your Order
          </h2>
          <p className="text-lg text-gray-600">
            Simple, secure, and fast checkout process
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Product Selection */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Select Your Product
                </h3>
                <div className="space-y-3">
                  {products.map((product) => (
                    <label
                      key={product.id}
                      className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition ${
                        selectedProduct === product.id
                          ? "border-amber-500 bg-amber-50"
                          : "border-gray-200 bg-white hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="product"
                        value={product.id}
                        checked={selectedProduct === product.id}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-2xl ml-4">{product.image}</span>
                      <div className="ml-4 flex-1">
                        <p className="font-semibold text-gray-900">
                          {product.name}
                        </p>
                      </div>
                      <span className="font-bold text-gray-900">
                        ৳{product.price}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Customer Information */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Your Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="District, Thana, and Village"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="01XXXXXXXXX"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Shipping Method
                </h3>
                <div className="space-y-3">
                  {Object.entries(shippingCosts).map(([key, cost]) => (
                    <label
                      key={key}
                      className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition ${
                        formData.shipping === key
                          ? "border-amber-500 bg-amber-50"
                          : "border-gray-200 bg-white hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        value={key}
                        checked={formData.shipping === key}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <div className="ml-4 flex-1">
                        <p className="font-semibold text-gray-900">
                          {key === "outside-dhaka"
                            ? "Outside Dhaka"
                            : "Inside Dhaka"}
                        </p>
                      </div>
                      <span className="font-bold text-gray-900">৳{cost}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💳</span>
                  <div>
                    <p className="font-semibold text-gray-900">
                      Cash on Delivery
                    </p>
                    <p className="text-sm text-gray-600">
                      Pay when you receive your order
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
              >
                Confirm Order
              </button>
            </form>
          </div>

          {/* Right - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h3>

              {/* Product Summary */}
              <div className="mb-6 pb-6 border-b border-gray-300">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{selectedProductData.image}</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {selectedProductData.name}
                    </p>
                    <p className="text-xs text-gray-500">50ML</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Product Price</span>
                  <span className="font-bold text-gray-900">
                    ৳{selectedProductData.price}
                  </span>
                </div>
              </div>

              {/* Shipping Summary */}
              <div className="mb-6 pb-6 border-b border-gray-300">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">
                    Shipping (
                    {formData.shipping === "outside-dhaka"
                      ? "Outside Dhaka"
                      : "Inside Dhaka"}
                    )
                  </span>
                  <span className="font-bold text-gray-900">
                    ৳{shippingCost}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                    ৳{total}
                  </span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <span>✓</span>
                  <span>100% Secure</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span>✓</span>
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span>✓</span>
                  <span>Money Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

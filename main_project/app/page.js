"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductSlider from "@/components/ProductSlider";
import WhyChoose from "@/components/WhyChoose";
import ProductDetails from "@/components/ProductDetails";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState("male");

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductSlider
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
      />
      <WhyChoose />
      <ProductDetails />
      <OrderForm
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
      />
      <Footer />
    </div>
  );
}

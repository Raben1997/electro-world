"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Swal from "sweetalert2";

const ProductDetailsPage = () => {
  const params = useParams();
  const { id } = params;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    // Fetch from local MongoDB API route
    fetch("/api/products")
      .then(async (res) => {
        const text = await res.text();
        try {
          const data = text ? JSON.parse(text) : [];
          // Find the product by id
          const selectedProduct = data.find((p) => p._id === id);
          setProduct(selectedProduct || null);
          setMainImage(selectedProduct?.images?.[0] || "/placeholder.png");
        } catch (err) {
          console.error("JSON parse error:", err);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    Swal.fire({
      icon: "success",
      title: "Added to Cart",
      text: `${product.title} has been added to your cart successfully!`,
      timer: 2000,
      showConfirmButton: false,
    });
  };

  if (loading)
    return (
      <>
        <Header />
        <div className="py-10 md:py-20">
          <p className="text-center text-lg">Loading product details...</p>
        </div>
        <Footer />
      </>
    );

  if (!product)
    return (
      <>
        <Header />
        <div className="py-10 md:py-20">
          <p className="text-center text-lg">Product not found</p>
        </div>
        <Footer />
      </>
    );

  return (
    <>
      <Header />
      <div className="py-10 md:py-20 w-11/12 max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Left: Main Image + Gallery */}
          <div className="flex-1">
            <div className="mb-4 border rounded-lg overflow-hidden shadow-lg">
              <img
                src={mainImage}
                alt={product.title || "Product"}
                className="w-full h-96 object-cover rounded-lg transform transition-transform duration-300 hover:scale-110 cursor-zoom-in"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto">
              {product.images?.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.title || "Product"} ${idx + 1}`}
                  className={`h-20 w-20 object-cover rounded-lg cursor-pointer border-2 transition-transform transform ${mainImage === img ? "border-blue-600" : "border-gray-200"
                    }`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex-1 flex flex-col justify-start">
            <h1 className="text-3xl font-bold mb-6 text-center md:text-left">
              {product.title || "No title"}
            </h1>
            <p className="text-2xl font-semibold text-blue-600 mb-6">
              Price : ${product.price || "N/A"}
            </p>
            <p className="text-gray-700 mb-6">{product.description || "No description"}</p>
            <div className="flex items-center gap-3 mb-6">
              {product.category?.image && (
                <img
                  src={product.category.image}
                  alt={product.category.name || "Category"}
                  className="h-12 w-12 object-cover rounded-full shadow"
                />
              )}
              <p className="font-medium text-lg">
                Category: {product.category?.name || "N/A"}
              </p>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 transition w-full md:w-auto shadow-lg cursor-pointer"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductDetailsPage;

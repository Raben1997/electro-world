"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AddProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    categoryName: "",
    images: "",
  });

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push("/login?callbackUrl=/dashboard/add-product");
    }
  }, [session, status, router]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const imagesArray = formData.images.split(",").map((img) => img.trim());

    const productData = {
      title: formData.title,
      description: formData.description,
      price: parseFloat(formData.price),
      category: { name: formData.categoryName },
      images: imagesArray,
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Product Added",
          text: "Your product has been added successfully!",
          timer: 1500,
          showConfirmButton: false,
        });

        setFormData({
          title: "",
          description: "",
          price: "",
          categoryName: "",
          images: "",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: data.error || "Something went wrong!",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong!",
      });
      console.error(err);
    }

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });

  };

  if (!session) return <p className="text-center mt-10">Redirecting to login...</p>;



  return (
    <>
      <Header />
      <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB] py-10 md:py-20">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md border border-[#E5E7EB]"
        >
          <h2 className="text-3xl font-bold text-[#111827] mb-6 text-center">
            Add Product
          </h2>

          {/* Title */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#111827] mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              placeholder="Enter product title"
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#111827] mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              placeholder="Enter product description"
            />
          </div>

          {/* Price */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#111827] mb-1">
              Price
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              placeholder="Enter product price"
            />
          </div>

          {/* Category */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#111827] mb-1">
              Category Name
            </label>
            <input
              type="text"
              name="categoryName"
              value={formData.categoryName}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              placeholder="Enter category"
            />
          </div>

          {/* Images */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#111827] mb-1">
              Images (comma separated URLs)
            </label>
            <input
              type="text"
              name="images"
              value={formData.images}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              placeholder="https://img1.jpg, https://img2.jpg"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold py-3 rounded-lg transition cursor-pointer shadow-lg"
          >
            Add Product
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    photo: "",
    name: "",
    email: "",
    password: "",
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Photo upload handler
  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    const form = new FormData();
    form.append("image", file);

    try {
      setLoading(true);
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGE_UPLOAD_API}`,
        { method: "POST", body: form }
      );
      const data = await res.json();
      if (data.success) {
        setFormData({ ...formData, photo: data.data.url });
        Swal.fire({
          icon: "success",
          title: "Photo Uploaded",
          text: "Profile picture uploaded successfully!",
          timer: 1200,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Upload Failed",
          text: "Could not upload the photo.",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Upload Error",
        text: "Something went wrong while uploading.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Registration Successful",
          text: "Welcome aboard!",
          timer: 1500,
          showConfirmButton: false,
        });
        setFormData({ photo: "", name: "", email: "", password: "" });
        setPreview(null);
        setTimeout(() => router.push("/login"), 1500);
      } else {
        Swal.fire({ icon: "error", title: "Failed", text: data.error });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong!",
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <Header />
      <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB] px-4 py-10 md:py-20">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md border border-[#E5E7EB] space-y-6"
        >
          <h2 className="text-3xl font-bold text-[#111827] mb-6 text-center">
            Create Account
          </h2>

          {/* Photo Upload */}
          <div className="flex flex-col items-center">
            <div
              className={`w-28 h-28 rounded-full border-2 ${preview ? "border-[#2563EB]" : "border-[#E5E7EB]"
                } overflow-hidden flex items-center justify-center bg-[#F3F4F6] relative cursor-pointer hover:shadow-lg transition`}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-[#6B7280] font-medium">Upload</span>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={loading}
              />
            </div>
            <p className="text-sm text-[#6B7280] mt-2">
              Upload a profile picture (optional)
            </p>
          </div>

          {/* Name */}
          <div>
            <label className="block text-[#111827] mb-1 font-medium">Name</label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] transition"
              disabled={loading}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#111827] mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] transition"
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-[#111827] mb-1 font-medium">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              required
              placeholder="Enter your password"
              className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] transition"
              disabled={loading}
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold py-3 rounded-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : "Register"}
          </button>

          {/* Already have account */}
          <p className="text-center text-sm text-[#6B7280] ">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#10B981] font-medium hover:underline"
            >
              Login
            </a>
          </p>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default RegisterForm;

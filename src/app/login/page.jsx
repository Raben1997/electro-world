"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Swal from "sweetalert2";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Login() {
    const router = useRouter();
    const [formData, setFormData] = useState({ email: "", password: "" });

    // Input change handler
    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    // Credentials login
    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await signIn("credentials", {
            redirect: false,
            email: formData.email,
            password: formData.password,
        });

        if (!res.error) {
            Swal.fire({
                icon: "success",
                title: "Login Successful",
                text: "Welcome back!",
                timer: 1500,
                showConfirmButton: false,
            });
            setTimeout(() => router.push("/products"), 1500); // redirect after SweetAlert
        } else {
            Swal.fire({
                icon: "error",
                title: "Login Failed",
                text: "Invalid credentials!",
            });
        }
    };

    // Google login
    const handleGoogleLogin = () => {
        signIn("google", { callbackUrl: "/products" }); // ✅ redirect to /products
    };


    return (
        <>
            <Header />
            <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB] py-10 md:py-20">
                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md border border-[#E5E7EB]"
                >
                    <h2 className="text-3xl font-bold text-[#111827] mb-6 text-center">
                        Login
                    </h2>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-[#111827] mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            onChange={handleChange}
                            required
                            className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#111827] mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            onChange={handleChange}
                            required
                            className="w-full p-3 border rounded-lg border-[#E5E7EB] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#2563EB] hover:bg-[#1E40AF] text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                    >
                        Login with Credentials
                    </button>

                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                    >
                        Login with Google
                    </button>

                    <p className="text-center text-sm text-[#6B7280] mt-4">
                        Don’t have an account?{" "}
                        <Link
                            href="/register"
                            className="text-[#10B981] font-medium hover:underline"
                        >
                            Register
                        </Link>
                    </p>
                </form>
            </div>
            <Footer />
        </>
    );
}

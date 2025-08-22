"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

const ProductHighlights = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/products")
            .then(async (res) => {
                const text = await res.text();
                const data = text ? JSON.parse(text) : [];
                setProducts(data.slice(0, 8)); // Show first 8 highlights
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading)
        return (
            <div className="py-10 md:py-20">
                <p className="text-center text-lg">Loading highlights...</p>
            </div>
        );

    return (
        <section className="py-10 md:py-20 bg-gray-50">
            <div className="w-11/12 max-w-[1440px] mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center">Product Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Link href="/products" className="text-blue-600 font-semibold hover:underline">
                        View All Products &rarr;
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProductHighlights;

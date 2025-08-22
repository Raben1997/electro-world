"use client";

import React from "react";
import { useRouter } from "next/navigation"; // Next 13+ App Router

const ProductCard = ({ product }) => {
    const router = useRouter();

    const handleDetails = () => {
        router.push(`/products/${product._id}`);
    };

    return (
        <div className="border rounded-lg shadow-lg overflow-hidden flex flex-col">
            <img
                src={product.images?.[0] || "/placeholder.png"}
                alt={product.title}
                className="h-48 w-full object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <h2 className="font-bold text-lg mb-2">{product.title}</h2>
                <p className="text-gray-600 text-sm mb-4 flex-1">
                    {product.description.length > 100
                        ? product.description.slice(0, 100) + "..."
                        : product.description}
                </p>
                <p className="font-semibold text-blue-600 mb-4">Price : ${product.price}</p>
                <button
                    onClick={handleDetails}
                    className="mt-auto bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition cursor-pointer"
                >
                    Show Details
                </button>
            </div>
        </div>
    );
};

export default ProductCard;

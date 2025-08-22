"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { navLinks } from "./navLinks";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

const Header = () => {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = useSession();


    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;

            if (scrollPosition > 200) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);


    // Add Product click handler
    const handleAddProductClick = () => {
        if (session) {
            router.push("/dashboard/add-product");
        } else {
            router.push("/login");
        }
    };

    return (
        // <div className="bg-[#F9FAFB] shadow-md border-b border-[#E5E7EB]">
        <div
            className={`bg-[#F9FAFB] shadow-md border-b border-[#E5E7EB] ${scrolled ? "fixed top-0 left-0 right-0 z-50" : ""
                }`}
        >
            <div className="w-11/12 max-w-[1440px] mx-auto">
                <div className="navbar !px-0">
                    <div className="navbar-start">
                        <Link
                            href={"/"}
                            className="text-[#2563EB] font-extrabold text-xl sm:text-3xl md:text-4xl"
                        >
                            Electro <span className="text-[#10B981]">World</span>
                        </Link>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`${pathname === link.href
                                            ? "text-[#2563EB] font-semibold border-b-2 border-[#2563EB]"
                                            : "text-[#111827]"
                                            } hover:text-[#2563EB]`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <button
                                    onClick={handleAddProductClick}
                                    className={`${pathname === "/dashboard/add-product"
                                        ? "text-[#2563EB] font-semibold border-b-2 border-[#2563EB]"
                                        : "text-[#111827]"
                                        } hover:text-[#2563EB"}`}
                                >
                                    Add Product
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div className="navbar-end">
                        <div className="dropdown dropdown-end mr-2">
                            {/* <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="User Avatar"
                                        src={session?.user?.image || "https://i.ibb.co/tPPcfnd0/blank-profile-picture-973460-1280.webp"}
                                    />
                                </div>
                            </div> */}
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                            >
                                {session ? (
                                    <>
                                        <li>
                                            <span className="font-semibold text-[#2563EB]">
                                                {session.user?.name || "User"}
                                            </span>
                                        </li>
                                        <li>
                                            <button
                                                onClick={() => signOut({ callbackUrl: "/login" })}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                Logout
                                            </button>
                                        </li>
                                    </>
                                ) : (
                                    <>
                                        <li>
                                            <button onClick={() => router.push("/login")}>
                                                Login
                                            </button>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </div>

                        {session ? (
                            <button
                                className="btn rounded-lg bg-[#2563EB] hover:bg-[#1E40AF] text-white border-none"
                                onClick={() => {
                                    const protectedRoutes = ["/dashboard/add-product", "/dashboard"]; // protected pages
                                    if (protectedRoutes.includes(pathname)) {
                                        signOut({ callbackUrl: "/login" }); // protected হলে login page redirect
                                    } else {
                                        signOut({ redirect: false }); // public page → শুধু logout
                                    }
                                }}
                            >
                                Logout
                            </button>
                        ) : (
                            <button
                                className="btn bg-[#2563EB] hover:bg-[#1E40AF] text-white border-none rounded-lg"
                                onClick={() => router.push("/login")}
                            >
                                Login
                            </button>
                        )}
                        <div className="dropdown dropdown-end">
                            <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost text-[#111827] lg:hidden !m-0 !pr-0"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h8m-8 6h16"
                                    />
                                </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-[#F9FAFB] rounded-box z-10 mt-3 w-52 p-2 shadow-md"
                            >
                                {navLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className={`${pathname === link.href
                                                ? "text-[#2563EB] font-semibold"
                                                : "text-[#111827]"
                                                } hover:text-[#2563EB]`}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <button
                                        onClick={handleAddProductClick}
                                        className={`${pathname === "/dashboard/add-product"
                                            ? "text-[#2563EB] font-semibold border-b-2 border-[#2563EB]"
                                            : "text-[#111827]"
                                            } hover:text-[#2563EB"}`}
                                    >
                                        Add Product
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;

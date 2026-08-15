"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
    { label: "About", href: "/#about" },
    { label: "Exclusive", href: "/exclusive" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
    ];

    export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50">
        <nav className="border-b border-white/[0.07] bg-[#0a0909]/75 backdrop-blur-2xl">
            <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">

            {/* LOGO */}
            <Link
                href="/"
                onClick={closeMenu}
                className="font-serif text-2xl tracking-[0.18em] transition-opacity hover:opacity-60"
            >
                LUNA
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center gap-10 md:flex">
                {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-[9px] uppercase tracking-[0.3em] text-white/45 transition-colors duration-500 hover:text-white"
                >
                    {link.label}
                </Link>
                ))}
            </div>

            {/* DESKTOP CTA */}
            <div className="hidden md:block">
                <Link
                href="/exclusive"
                className="group flex items-center gap-4 border border-white/30 px-5 py-3 text-[10px] uppercase tracking-[0.25em] transition duration-500 hover:bg-white hover:text-black"
                >
                Private access

                <span className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                </span>
                </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                className="text-[10px] uppercase tracking-[0.25em] md:hidden"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "Close" : "Menu"}
            </button>
            </div>

            {/* MOBILE MENU */}
            {menuOpen && (
            <div className="border-t border-white/10 bg-[#0a0909] px-6 py-6 md:hidden">
                <div className="flex flex-col">
                {navLinks.map((link) => (
                    <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="border-b border-white/10 py-5 text-xs uppercase tracking-[0.25em] text-white/70 transition hover:text-white"
                    >
                    {link.label}
                    </Link>
                ))}

                <Link
                    href="/exclusive"
                    onClick={closeMenu}
                    className="mt-6 flex items-center justify-between bg-white px-5 py-4 text-[10px] uppercase tracking-[0.25em] text-black"
                >
                    Private access

                    <span>→</span>
                </Link>
                </div>
            </div>
            )}
        </nav>
        </header>
    );
}
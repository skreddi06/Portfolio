"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Code2, Briefcase, Cpu, Mail } from "lucide-react";
import clsx from "clsx";

const navItems = [
    { name: "Home", href: "/", icon: Terminal },
    { name: "Skills", href: "#skills", icon: Code2 },
    { name: "Experience", href: "#experience", icon: Briefcase },
    { name: "Projects", href: "#projects", icon: Cpu },
    { name: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-[#0a0f1c]/80 backdrop-blur-md border-white/10 py-4"
                    : "bg-transparent border-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-xl font-mono font-bold text-white flex items-center gap-2">
                    <span className="text-primary">{">"}</span>
                    Kiran.dev
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-gray-400 hover:text-white transition-colors font-mono text-sm flex items-center gap-2 group"
                        >
                            <item.icon className="w-4 h-4 group-hover:text-secondary transition-colors" />
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Toggle (Simplified for now) */}
                <div className="md:hidden">
                    {/* Add mobile menu logic here if needed */}
                </div>
            </div>
        </motion.nav>
    );
}

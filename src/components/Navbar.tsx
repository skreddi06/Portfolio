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
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="fixed top-6 inset-x-0 z-50 flex justify-center pointer-events-none"
        >
            <div 
                className={clsx(
                    "pointer-events-auto flex items-center justify-between gap-8 px-6 py-3 rounded-full transition-all duration-300 border backdrop-blur-xl",
                    scrolled
                        ? "bg-[#0a0f1c]/80 border-white/10 shadow-lg shadow-emerald-500/10"
                        : "bg-transparent border-transparent"
                )}
            >
                <Link href="/" className="text-lg font-mono font-bold text-white flex items-center gap-2 mr-4">
                    <span className="text-emerald-400">{">"}</span>
                    Kiran.dev
                </Link>

                <div className="hidden md:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative text-sm font-mono text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                        >
                            <span className="relative z-10">{item.name}</span>
                            <span className="absolute inset-x-0 -bottom-1 h-px bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </Link>
                    ))}
                </div>
                
                {/* Mobile Menu Icon Placeholder */}
                <div className="md:hidden text-gray-400">
                    {/* Add Menu Icon Here */}
                </div>
            </div>
        </motion.nav>
    );
}

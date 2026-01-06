"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, ArrowRight, Linkedin } from "lucide-react";
import RagAnimation from "./Effects/RagAnimation";

const roles = ["Building Agentic AI", "Scaling RAG Systems", "Optimizing Inference"];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setText(currentRole.substring(0, text.length + 1));
                if (text.length === currentRole.length) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setText(currentRole.substring(0, text.length - 1));
                if (text.length === 0) {
                    setIsDeleting(false);
                    setRoleIndex((prev) => (prev + 1) % roles.length);
                }
            }
        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [text, isDeleting, roleIndex]);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Left: Text Content */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col gap-6"
                >
                    <div className="flex items-center gap-2">
                        <span className="h-[1px] w-8 bg-primary"></span>
                        <span className="text-primary font-mono text-sm tracking-widest uppercase">Machine Learning Engineer</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-sans tracking-tight">
                        Kiran
                        <span className="text-gray-500">.dev</span>
                    </h1>

                    <div className="h-8 font-mono text-xl text-gray-400">
                        {"> "} {text} <span className="animate-pulse">|</span>
                    </div>

                    <p className="text-gray-400 max-w-lg leading-relaxed">
                        Specializing in Agentic AI & MLOps. Transforming ambiguous research into production-grade systems.
                    </p>

                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Impact</span>
                        <div className="text-4xl font-bold text-primary drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                            $2B+ Value Unlocked
                        </div>
                    </div>

                    <div className="flex items-center gap-4 mt-4">
                        <a href="#projects" className="px-6 py-3 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:border-primary/50 rounded-lg transition-all font-mono text-sm flex items-center gap-2 group">
                            View Case Studies <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="https://github.com/skreddi06" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 rounded-lg transition-all font-mono text-sm flex items-center gap-2">
                            <Github className="w-4 h-4" /> GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/sri-sai-kiran-reddy-3b566117a/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-blue-600/10 text-blue-400 border border-blue-600/20 hover:bg-blue-600/20 rounded-lg transition-all font-mono text-sm flex items-center gap-2">
                            <Linkedin className="w-4 h-4" /> LinkedIn
                        </a>
                    </div>
                </motion.div>

                {/* Right: Visual RAG Pipeline */}
                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <RagAnimation />
                </motion.div>
            </div>
        </section>
    );
}

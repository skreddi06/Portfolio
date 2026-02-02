"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import RagAnimation from "./Effects/RagAnimation";

const roles = ["Building Agentic AI", "Scaling RAG Systems", "Optimizing Inference"];

// Magnetic Button Component
function MagneticButton({ children, href, className }: { children: React.ReactNode; href: string; className: string }) {
    const ref = useRef<HTMLAnchorElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 150, damping: 15 });
    const springY = useSpring(y, { stiffness: 150, damping: 15 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.15);
        y.set((e.clientY - centerY) * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.a
            ref={ref}
            href={href}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </motion.a>
    );
}

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [isInitializing, setIsInitializing] = useState(true);
    const [initText, setInitText] = useState("");

    // Initialize sequence
    useEffect(() => {
        const initSequence = "> initializing_profile...";
        if (isInitializing) {
            const timeout = setTimeout(() => {
                if (initText.length < initSequence.length) {
                    setInitText(initSequence.substring(0, initText.length + 1));
                } else {
                    setTimeout(() => setIsInitializing(false), 800);
                }
            }, 50);
            return () => clearTimeout(timeout);
        }
    }, [initText, isInitializing]);

    // Role typing effect
    useEffect(() => {
        if (isInitializing) return;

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
    }, [text, isDeleting, roleIndex, isInitializing]);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Left: Text Content */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                    className="flex flex-col gap-6"
                >
                    <div className="flex items-center gap-2">
                        <span className="h-[1px] w-8 bg-primary"></span>
                        <span className="text-primary font-mono text-sm tracking-widest uppercase">Machine Learning Engineer</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-sans tracking-tight">

                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400"> Sai Kiran Reddy Gorla</span>
                    </h1>

                    <div className="h-8 font-mono text-xl text-gray-400">
                        {isInitializing ? (
                            <span className="text-emerald-400">{initText}<span className="animate-pulse">_</span></span>
                        ) : (
                            <>{">"} {text} <span className="animate-pulse">|</span></>
                        )}
                    </div>

                    <p className="text-gray-400 max-w-lg leading-relaxed">
                        Specializing in Agentic AI & MLOps. Transforming ambiguous research into production-grade systems.
                    </p>

                    <div className="flex flex-col gap-1 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md w-fit shadow-2xl shadow-emerald-500/10 transition-transform hover:scale-[1.02]">
                        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Career Impact</span>
                        <div className="text-4xl font-bold text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">
                            $2B+ Value Unlocked
                        </div>
                    </div>

                    <div className="flex items-center gap-4 mt-4 flex-wrap">
                        <MagneticButton
                            href="https://github.com/skreddi06"
                            className="px-6 py-3 bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 rounded-lg transition-all font-mono text-sm flex items-center gap-2"
                        >
                            <Github className="w-4 h-4" /> GitHub
                        </MagneticButton>
                        <MagneticButton
                            href="https://www.linkedin.com/in/sri-sai-kiran-reddy-3b566117a/"
                            className="px-6 py-3 bg-blue-600/10 text-blue-400 border border-blue-600/20 hover:bg-blue-600/20 rounded-lg transition-all font-mono text-sm flex items-center gap-2"
                        >
                            <Linkedin className="w-4 h-4" /> LinkedIn
                        </MagneticButton>
                    </div>
                </motion.div>

                {/* Right: Visual RAG Pipeline */}
                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
                >
                    <RagAnimation />
                </motion.div>
            </div>
        </section>
    );
}


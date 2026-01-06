"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Database, Brain, User, FileCode, Server, Cpu } from "lucide-react";

// Project data based on personal projects
const projects = [
    {
        id: "llm-autopilot",
        title: "LLM Autopilot",
        company: "Personal Project",
        tagline: "Self-healing infrastructure that sees the future.",
        impact: "99.9% Goodput",
        impactColor: "text-emerald-400",
        stack: [
            { name: "Reinforcement Learning", tooltip: "PPO agent trained to optimize throughput vs. latency" },
            { name: "Python / PyTorch", tooltip: "Core controller logic and model training" },
            { name: "Ray Serve", tooltip: "Distributed scaling and orchestration" },
            { name: "vLLM", tooltip: "High-performance inference engine integration" },
        ],
        problem: "The bottleneck is **GPU Memory (KV-Cache)**. During bursts, the cache saturates instantly, forcing the engine to swap to slow system RAM. Standard autoscalers (K8s HPA) are blind to this GPU-internal saturation, causing 50x latency spikes before new capacity arrives.",
        solutionFlow: ["Traffic State", "RL Prediction", "Proactive Scale", "Stable Latency"],
        gradient: "from-emerald-500/20 to-teal-500/10",
        borderGlow: "hover:shadow-emerald-500/20",
    },
    {
        id: "twitter-sentiment",
        title: "Stock Sentiment Predictor",
        company: "Personal Project",
        tagline: "Predicting market movements via Twitter analysis.",
        impact: "89% Accuracy",
        impactColor: "text-blue-400",
        stack: [
            { name: "BERT", tooltip: "Fine-tuned for financial sentiment" },
            { name: "Twitter API", tooltip: "Real-time tweet streaming" },
            { name: "LSTM", tooltip: "Time-series price prediction" },
            { name: "Pandas", tooltip: "Data processing & feature engineering" },
        ],
        problem: "Traditional stock analysis ignores social sentiment. Market movements are increasingly driven by real-time public opinion, yet most models only consider historical price data and fundamentals.",
        solutionFlow: ["Twitter Feed", "Sentiment Model", "Price Predictor", "Trading Signal"],
        gradient: "from-blue-500/20 to-indigo-500/10",
        borderGlow: "hover:shadow-blue-500/20",
    },
    {
        id: "job-sniper",
        title: "The Job Sniper",
        company: "Personal Project",
        tagline: "Chrome extension for intelligent job tracking & outreach.",
        impact: "Full-Stack",
        impactColor: "text-purple-400",
        stack: [
            { name: "Chrome Extension", tooltip: "Manifest V3 with content scripts" },
            { name: "FastAPI", tooltip: "Python backend for OSINT & email" },
            { name: "Docker", tooltip: "Containerized application for consistent deployment" },
            { name: "Streamlit", tooltip: "Analytics dashboard for job tracking" },
        ],
        problem: "Job hunting is chaotic. Tracking applications across multiple platforms, researching hiring managers, and crafting personalized outreach emails is time-consuming and error-prone.",
        solutionFlow: ["Job Page", "Auto-Extract", "Manager OSINT", "Email Draft"],
        gradient: "from-purple-500/20 to-pink-500/10",
        borderGlow: "hover:shadow-purple-500/20",
    },
];

// SVG noise filter for tactile texture
const NoiseFilter = () => (
    <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none">
        <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
);

// Kinetic text animation component
const KineticText = ({ text, className }: { text: string; className?: string }) => (
    <span className={className}>
        {text.split("").map((char, i) => (
            <motion.span
                key={i}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.03, type: "spring", stiffness: 200 }}
                className="inline-block"
                style={{ display: char === " " ? "inline" : "inline-block" }}
            >
                {char === " " ? "\u00A0" : char}
            </motion.span>
        ))}
    </span>
);

// Tech pill with tooltip
const TechPill = ({ name, tooltip }: { name: string; tooltip: string }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <div className="relative">
            <motion.span
                onHoverStart={() => setShowTooltip(true)}
                onHoverEnd={() => setShowTooltip(false)}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-mono text-gray-300 cursor-pointer hover:border-primary/50 hover:bg-white/10 transition-colors block"
            >
                {name}
            </motion.span>
            <AnimatePresence>
                {showTooltip && (
                    <motion.div
                        initial={{ opacity: 0, y: 5, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-2 bg-slate-800 border border-white/10 rounded-lg text-xs text-gray-300 whitespace-nowrap z-50 shadow-xl"
                    >
                        {tooltip}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 bg-slate-800 border-r border-b border-white/10 rotate-45 -mt-1" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Flow diagram with icons
const FlowDiagram = ({ steps }: { steps: string[] }) => {
    const getIcon = (step: string) => {
        if (step.toLowerCase().includes("user") || step.toLowerCase().includes("document")) return User;
        if (step.toLowerCase().includes("llm") || step.toLowerCase().includes("model") || step.toLowerCase().includes("engine")) return Brain;
        if (step.toLowerCase().includes("db") || step.toLowerCase().includes("data") || step.toLowerCase().includes("cluster")) return Database;
        if (step.toLowerCase().includes("code")) return FileCode;
        if (step.toLowerCase().includes("server")) return Server;
        return Cpu;
    };

    return (
        <div className="flex items-center justify-center gap-2 flex-wrap">
            {steps.map((step, i) => {
                const Icon = getIcon(step);
                return (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center"
                    >
                        <div className="flex flex-col items-center gap-1">
                            <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                                <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <span className="text-xs text-gray-500 font-mono text-center max-w-[80px]">{step}</span>
                        </div>
                        {i < steps.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-gray-600 mx-2 flex-shrink-0" />
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
};

// Expanded card content (Bento Grid)
const ExpandedCard = ({
    project,
    onClose,
}: {
    project: typeof projects[0];
    onClose: () => void;
}) => {
    const modalRef = useRef<HTMLDivElement>(null);

    // Focus trap and escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKeyDown);
        modalRef.current?.focus();
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Expanded Card */}
            <motion.div
                ref={modalRef}
                layoutId={project.id}
                className="fixed inset-4 md:inset-8 lg:inset-16 z-50 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl will-change-transform"
                tabIndex={-1}
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${project.id}-title`}
            >
                <NoiseFilter />

                {/* Close Button */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    onClick={onClose}
                    className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors z-50 group"
                    aria-label="Close project details"
                >
                    <X className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </motion.button>

                {/* Content - Bento Grid */}
                <div className="h-full overflow-y-auto p-6 md:p-10">
                    {/* Header */}
                    <div className="mb-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2"
                        >
                            {project.company}
                        </motion.div>
                        <h2 id={`${project.id}-title`} className="text-3xl md:text-5xl font-bold text-white mb-4 font-mono">
                            <KineticText text={project.title} />
                        </h2>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg text-gray-400 mb-4"
                        >
                            {project.tagline}
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className={`text-2xl md:text-3xl font-bold ${project.impactColor} inline-block`}
                            style={{
                                textShadow: project.impactColor.includes("emerald")
                                    ? "0 0 30px rgba(52, 211, 153, 0.5)"
                                    : project.impactColor.includes("blue")
                                        ? "0 0 30px rgba(59, 130, 246, 0.5)"
                                        : "0 0 30px rgba(168, 85, 247, 0.5)",
                            }}
                        >
                            {project.impact}
                        </motion.div>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* The Problem */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className="text-sm font-mono text-red-400 uppercase tracking-wider mb-3">
                                The Bottleneck
                            </h3>
                            <p className="text-gray-300 leading-relaxed">{project.problem}</p>
                        </motion.div>

                        {/* The Architecture */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">
                                The Architecture
                            </h3>
                            <FlowDiagram steps={project.solutionFlow} />
                        </motion.div>

                        {/* The Stack */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className="text-sm font-mono text-secondary uppercase tracking-wider mb-4">
                                Tech Stack
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {project.stack.map((tech) => (
                                    <TechPill key={tech.name} name={tech.name} tooltip={tech.tooltip} />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Gradient border overlay */}
                <div
                    className="absolute inset-0 pointer-events-none rounded-3xl"
                    style={{
                        background: `linear-gradient(135deg, ${project.impactColor.includes("emerald")
                            ? "rgba(52, 211, 153, 0.1)"
                            : project.impactColor.includes("blue")
                                ? "rgba(59, 130, 246, 0.1)"
                                : "rgba(168, 85, 247, 0.1)"
                            } 0%, transparent 50%)`,
                    }}
                />
            </motion.div>
        </>
    );
};

// Individual Project Card
const ProjectCard = ({
    project,
    index,
    onSelect,
}: {
    project: typeof projects[0];
    index: number;
    onSelect: () => void;
}) => {
    return (
        <motion.div
            layoutId={project.id}
            onClick={onSelect}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
            whileHover={{
                y: -12,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
            className={`relative bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden cursor-pointer group will-change-transform shadow-xl ${project.borderGlow} hover:shadow-2xl transition-shadow duration-300`}
        >
            <NoiseFilter />

            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60`} />

            {/* Animated gradient border on hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: `linear-gradient(135deg, ${project.impactColor.includes("emerald")
                        ? "rgba(52, 211, 153, 0.2)"
                        : project.impactColor.includes("blue")
                            ? "rgba(59, 130, 246, 0.2)"
                            : "rgba(168, 85, 247, 0.2)"
                        } 0%, transparent 60%)`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 p-6 md:p-8 h-full flex flex-col min-h-[320px]">
                {/* Company badge */}
                <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-3">
                    {project.company}
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-mono group-hover:text-primary transition-colors">
                    {project.title}
                </h3>

                {/* Tagline */}
                <p className="text-gray-400 mb-4 text-sm md:text-base">{project.tagline}</p>

                {/* Impact Metric - Hero element */}
                <div
                    className={`text-2xl md:text-3xl font-bold ${project.impactColor} mb-6`}
                    style={{
                        textShadow: project.impactColor.includes("emerald")
                            ? "0 0 25px rgba(52, 211, 153, 0.5)"
                            : project.impactColor.includes("blue")
                                ? "0 0 25px rgba(59, 130, 246, 0.5)"
                                : "0 0 25px rgba(168, 85, 247, 0.5)",
                    }}
                >
                    {project.impact}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.stack.map((tech) => (
                        <span
                            key={tech.name}
                            className="text-xs font-mono px-3 py-1.5 rounded-full border border-white/10 text-gray-400 bg-white/5 group-hover:border-white/20 transition-colors"
                        >
                            {tech.name}
                        </span>
                    ))}
                </div>

                {/* Click hint */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-gray-500 font-mono">Click to expand →</span>
                </div>
            </div>
        </motion.div>
    );
};

// Main ProjectStack Component - Now a horizontal grid layout
export default function ProjectStack() {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const selectedProject = projects.find((p) => p.id === selectedId);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (selectedId) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedId]);

    const handleClose = useCallback(() => setSelectedId(null), []);

    return (
        <section id="projects" className="py-20 bg-[#060912] overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-2">Featured Projects</h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary" />
                    <p className="text-gray-400 mt-4 max-w-lg">
                        High-impact ML systems deployed at scale. Click any card to dive deep.
                    </p>
                </motion.div>

                {/* Horizontal Grid of Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            onSelect={() => setSelectedId(project.id)}
                        />
                    ))}
                </div>
            </div>

            {/* Expanded Card Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ExpandedCard project={selectedProject} onClose={handleClose} />
                )}
            </AnimatePresence>
        </section>
    );
}

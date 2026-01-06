"use client";

import { useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Zap, Database, Brain, Lightbulb } from "lucide-react";
import Image from "next/image";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface WorkItem {
    title: string;
    description: string;
}

interface Experience {
    company: string;
    role: string;
    period: string;
    heroMetric: string;
    heroLabel: string;
    color: string;
    borderColor: string;
    glowColor: string;
    logo?: string;
    work: WorkItem[];
    challenge: string;
    techStack: string[];
}

const experiences: Experience[] = [
    {
        company: "Amazon",
        role: "Machine Learning Engineer II",
        period: "2025 - Present",
        heroMetric: "$2B+",
        heroLabel: "GMS Unlocked",
        color: "from-emerald-500 to-cyan-500",
        borderColor: "hover:border-emerald-500/50",
        glowColor: "rgba(52, 211, 153, 0.4)",
        logo: "/Amazon.png",
        work: [
            {
                title: "Agentic Architecture",
                description: "Engineered a Multi-Agent workflow (LangGraph/Bedrock) using RAG reasoning loops to automate global safety audits."
            },
            {
                title: "Inference Optimization",
                description: "Reduced P99 latency by 35% using TensorRT-LLM and slashed compute costs by 40% via Redis semantic caching."
            }
        ],
        challenge: "Initially, RAG retrieval was too slow for real-time audits. Implementing Semantic Caching taught me that in production LLMs, retrieval strategy is just as vital as model parameters.",
        techStack: ["LangGraph", "AWS Bedrock", "TensorRT-LLM", "Redis", "SageMaker", "Docker"],
    },
    {
        company: "McKesson",
        role: "Machine Learning Engineer",
        period: "2024 - 2025",
        heroMetric: "30%",
        heroLabel: "Extraction Uplift",
        color: "from-blue-500 to-purple-500",
        borderColor: "hover:border-blue-500/50",
        glowColor: "rgba(59, 130, 246, 0.4)",
        logo: "/Mckesson.png",
        work: [
            {
                title: "Clinical Intelligence",
                description: "Fine-tuned BioBERT for NER and built a Human-in-the-Loop system to route low-confidence clinical inferences to medical experts."
            },
            {
                title: "Data Scale",
                description: "Architected a HIPAA-aligned data lakehouse (Spark/Kafka) processing 2TB+ daily telemetry for real-time vector embeddings."
            }
        ],
        challenge: "LLM summaries were initially too wordy for clinical use. I utilized Chain-of-Thought prompting to refine reasoning, making summaries 2x more actionable for doctors.",
        techStack: ["BioBERT", "Apache Spark", "Kafka", "Terraform", "Kubernetes", "MLFlow"],
    },
    {
        company: "Neon IT Systems",
        role: "Data Scientist",
        period: "2020 - 2022",
        heroMetric: "40%",
        heroLabel: "Faster Decision-Making",
        color: "from-orange-500 to-pink-500",
        borderColor: "hover:border-orange-500/50",
        glowColor: "rgba(249, 115, 22, 0.4)",
        work: [
            {
                title: "Predictive Strategy",
                description: "Deployed LSTM/ARIMA time-series models for financial forecasting and overhauled NLP pipelines using BERT for sentiment analysis."
            },
            {
                title: "Automation",
                description: "Designed automated ETL/ELT pipelines that reduced data preprocessing time by 50% for downstream enterprise models."
            }
        ],
        challenge: "The LSTM model struggled with sudden market volatility. I integrated Causal Inference to validate model robustness, proving that data quality outweighs model complexity in finance.",
        techStack: ["Python", "PyTorch", "LSTM", "ARIMA", "BERT", "Tableau"],
    },
];

export default function ExperienceTimeline() {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useLayoutEffect(() => {
        if (typeof window === "undefined") return;

        const ctx = gsap.context(() => {
            // Animate the vertical line
            if (lineRef.current) {
                gsap.fromTo(
                    lineRef.current,
                    { scaleY: 0, transformOrigin: "top" },
                    {
                        scaleY: 1,
                        duration: 1.5,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 60%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            }

            // Animate cards from alternating sides with Mask Reveal
            cardsRef.current.forEach((card, index) => {
                if (!card) return;
                const fromLeft = index % 2 === 0;

                // Reset for GSAP control
                gsap.set(card, { opacity: 0, scale: 0.8, y: 50 });

                gsap.to(card, {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "back.out(1.5)", // Pop effect
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%", // Trigger earlier
                        toggleActions: "play none none reverse",
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="experience" className="py-20 bg-[#0a0f1c] overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-2">Experience</h2>
                    <div className="h-1 w-20 bg-primary mx-auto mb-4"></div>
                    <p className="text-gray-400 font-mono text-sm">The Timeline of Impact</p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Central Glowing Line */}
                    <div
                        ref={lineRef}
                        className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-emerald-400 via-blue-500 to-purple-500 rounded-full hidden md:block"
                        style={{ boxShadow: "0 0 20px rgba(52, 211, 153, 0.5)" }}
                    />

                    {/* Timeline Cards */}
                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div
                                key={index}
                                ref={(el) => { cardsRef.current[index] = el; }}
                                className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                            >
                                {/* Timeline Node */}
                                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br hidden md:flex items-center justify-center z-10"
                                    style={{
                                        background: `linear-gradient(135deg, ${exp.color.includes("emerald") ? "#34d399" : exp.color.includes("blue") ? "#3b82f6" : "#f97316"}, ${exp.color.includes("cyan") ? "#22d3ee" : exp.color.includes("purple") ? "#a855f7" : "#ec4899"})`,
                                        boxShadow: `0 0 15px ${exp.glowColor}`,
                                    }}
                                >
                                    <div className="w-2 h-2 rounded-full bg-white" />
                                </div>

                                {/* Card */}
                                <motion.div
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    className={`w-full md:w-[45%] ${index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}
                                >
                                    <div className={`bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 ${exp.borderColor} transition-all group`}>
                                        {/* Header with Logo */}
                                        <div className="flex items-start justify-between mb-5">
                                            <div className="flex items-center gap-4">
                                                {/* Company Logo */}
                                                {exp.logo ? (
                                                    <div className="w-20 h-20 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center overflow-hidden p-2 group-hover:scale-125 transition-transform duration-500">
                                                        <Image
                                                            src={exp.logo}
                                                            alt={`${exp.company} logo`}
                                                            width={70}
                                                            height={70}
                                                            className="object-contain"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${exp.color}`}>
                                                        <Briefcase className="w-5 h-5 text-white" />
                                                    </div>
                                                )}
                                                <div>
                                                    <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                                                    <div className="text-sm text-gray-400">{exp.role}</div>
                                                    <div className="font-mono text-xs text-gray-500">{exp.period}</div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hero Metric */}
                                        <div className="mb-5 p-4 rounded-xl bg-white/5 border border-white/5">
                                            <div className="flex items-baseline gap-2">
                                                <span
                                                    className={`text-4xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}
                                                    style={{ textShadow: `0 0 30px ${exp.glowColor}` }}
                                                >
                                                    {exp.heroMetric}
                                                </span>
                                                <span className="text-gray-400 font-mono text-sm">{exp.heroLabel}</span>
                                            </div>
                                        </div>

                                        {/* The Work */}
                                        <div className="mb-5 space-y-3">
                                            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
                                                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                                                THE WORK
                                            </div>
                                            {exp.work.map((item, i) => (
                                                <div key={i} className="pl-4 border-l-2 border-white/10">
                                                    <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                                                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                                </div>
                                            ))}
                                        </div>

                                        {/* The Challenge - Personal Insight */}
                                        <div className="mb-5 p-4 rounded-xl bg-gradient-to-br from-yellow-500/5 to-orange-500/5 border border-yellow-500/10">
                                            <div className="flex items-center gap-2 text-xs font-mono text-yellow-400 mb-2">
                                                <Lightbulb className="w-3 h-3" />
                                                THE CHALLENGE
                                            </div>
                                            <p className="text-gray-300 text-sm leading-relaxed italic">&ldquo;{exp.challenge}&rdquo;</p>
                                        </div>

                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap gap-2">
                                            {exp.techStack.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-gray-400 bg-white/5 group-hover:border-primary/50 group-hover:text-primary transition-colors"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

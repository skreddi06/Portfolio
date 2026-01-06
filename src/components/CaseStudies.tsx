"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";

const projects = [
    {
        title: "Multi-Agent Safety Audit Workflow",
        company: "Amazon",
        impact: "$2B+ GMS Unlocked",
        impactColor: "text-emerald-400",
        description: "Manual safety audits were slow and unscalable. Built a RAG reasoning loop using AWS Bedrock & LangGraph to automate compliance.",
        tags: ["LangGraph", "AWS Bedrock", "Vector DB"],
        stats: [
            { label: "Value", value: "$2B+" },
            { label: "Coverage", value: "100%" }
        ]
    },
    {
        title: "Clinical NLP & MLOps Pipeline",
        company: "McKesson",
        impact: "40% Cost Reduction",
        impactColor: "text-blue-400",
        description: "High cloud costs for documentation processing. Quantized BioBERT models on GPU instances with human-in-the-loop validation.",
        tags: ["BioBERT", "Kubernetes", "MLFlow"],
        stats: [
            { label: "Cost", value: "-40%" },
            { label: "Speed", value: "+20%" }
        ]
    }
];

export default function CaseStudies() {
    return (
        <section id="projects" className="py-20 bg-[#060912]">
            <div className="container mx-auto px-6">
                <div className="mb-12 flex items-end justify-between">
                    <div>
                        <h2 className="text-3xl font-mono font-bold text-white mb-2">Selected Work</h2>
                        <div className="h-1 w-20 bg-secondary"></div>
                    </div>
                    <div className="text-gray-500 font-mono text-sm hidden md:block">
                        {/* SHOWCASING HIGH IMPACT PROJECTS */}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group bg-[#0a0f1c] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all"
                        >
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <div className="text-xs font-mono text-gray-500 mb-1 uppercase tracking-wider">{project.company}</div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                                    </div>
                                    <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" />
                                </div>

                                <div className="mb-6">
                                    <p className="text-gray-400 leading-relaxed mb-4">{project.description}</p>
                                    <div className={`text-xl font-bold ${project.impactColor} flex items-center gap-2`}>
                                        <Lock className="w-4 h-4" /> {project.impact}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6 bg-white/5 rounded-xl p-4">
                                    {project.stats.map((stat, i) => (
                                        <div key={i}>
                                            <div className="text-xs text-gray-500 font-mono">{stat.label}</div>
                                            <div className="text-lg font-bold text-white">{stat.value}</div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-gray-400 bg-white/5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { Server, Brain, Zap, Container } from "lucide-react";

export default function BentoGrid() {
    return (
        <section id="skills" className="py-20 bg-[#0a0f1c]">
            <div className="container mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-3xl font-mono font-bold text-white mb-2">Technical Architecture</h2>
                    <div className="h-1 w-20 bg-primary"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
                    {/* Box 1: Core Stack (Large - Spans 2 cols) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Server className="w-32 h-32" />
                        </div>

                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <Container className="w-5 h-5 text-secondary" />
                            Production Infrastructure
                        </h3>

                        <p className="text-gray-400 mb-6 max-w-lg">
                            Building scalable, containerized systems for high-throughput inference.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {["Python", "PyTorch", "AWS", "Docker", "Kubernetes", "Redis"].map((tech) => (
                                <span key={tech} className="px-3 py-1 bg-[#0a0f1c] border border-white/10 rounded-lg text-sm text-gray-300 font-mono">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Box 2: GenAI (Tall - Spans 2 rows, actually let's make it standard 1x2 or just a separate card) */}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="md:row-span-2 bg-[#0d1321] border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all relative group"
                    >
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <Brain className="w-5 h-5 text-primary" />
                            Generative AI
                        </h3>

                        <div className="space-y-6 relative z-10">
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="text-sm text-gray-400 mb-1">Architecture</div>
                                <div className="font-mono text-white">RAG & Retrieval</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="text-sm text-gray-400 mb-1">Agents</div>
                                <div className="font-mono text-white">LangGraph & AutoGen</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="text-sm text-gray-400 mb-1">Fine-tuning</div>
                                <div className="font-mono text-white">LoRA & QLoRA</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box 3: Metric Highlight */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-secondary/5 animate-pulse"></div>
                        <Zap className="w-12 h-12 text-yellow-400 mb-4" />
                        <div className="text-5xl font-bold text-white mb-2">35%</div>
                        <div className="text-gray-300 font-mono text-sm">Latency Reduction</div>
                        <div className="text-xs text-gray-500 mt-2">via TensorRT-LLM</div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

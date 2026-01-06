"use client";

import { motion } from "framer-motion";
import { Database, FileText, BrainCircuit, ArrowRight, User } from "lucide-react";

export default function RagAnimation() {
    // Nodes setup removed as it was unused (hardcoded in JSX)

    return (
        <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center">
            <div className="relative w-full max-w-lg h-full p-4 border border-white/5 rounded-2xl bg-white/5 backdrop-blur-sm shadow-2xl overflow-hidden">
                <div className="absolute top-2 left-4 text-xs font-mono text-gray-500">RAG_PIPELINE_VISUALIZER // V1.0</div>

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    {/* User -> Query */}
                    <motion.line
                        x1="15%" y1="50%" x2="35%" y2="50%"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 3, repeat: Infinity, times: [0, 0.5, 1] }}
                    />
                    {/* Query -> DB */}
                    <motion.line
                        x1="35%" y1="50%" x2="55%" y2="25%"
                        stroke="rgba(59, 130, 246, 0.2)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                    />
                    {/* Query -> LLM */}
                    <motion.line
                        x1="35%" y1="50%" x2="55%" y2="75%"
                        stroke="rgba(168, 85, 247, 0.2)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                    />
                    {/* DB -> Response */}
                    <motion.line
                        x1="55%" y1="25%" x2="75%" y2="50%"
                        stroke="rgba(52, 211, 153, 0.2)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                    />
                    {/* LLM -> Response */}
                    <motion.line
                        x1="55%" y1="75%" x2="75%" y2="50%"
                        stroke="rgba(168, 85, 247, 0.2)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                    />
                </svg>

                {/* Nodes */}
                <div className="absolute inset-0 flex items-center justify-between px-8 z-10">
                    {/* Hardcoding positions for simplicity in flex container vs absolute coordinates */}
                    <Node id="user" icon={User} label="User" delay={0} color="text-white" />

                    <div className="flex flex-col items-center">
                        <ArrowRight className="text-gray-600 mb-2 w-4 h-4" />
                        <Node id="query" icon={FileText} label="Query" delay={0.5} color="text-blue-400" />
                    </div>

                    <div className="flex flex-col gap-12">
                        <Node id="db" icon={Database} label="Vector DB" delay={1} color="text-emerald-400" />
                        <Node id="llm" icon={BrainCircuit} label="LLM" delay={1} color="text-purple-400" />
                    </div>

                    <Node id="response" icon={FileText} label="Response" delay={2} color="text-white" />
                </div>
            </div>
        </div>
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
function Node({ icon: Icon, label, delay, color }: any) {
    return (
        <motion.div
            className={`flex flex-col items-center gap-2 p-3 bg-[#0a0f1c] border border-white/10 rounded-xl shadow-lg ${color}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, boxShadow: ["0 0 0px rgba(0,0,0,0)", "0 0 20px rgba(50,50,255,0.2)", "0 0 0px rgba(0,0,0,0)"] }}
            transition={{
                scale: { duration: 0.5, delay },
                opacity: { duration: 0.5, delay },
                boxShadow: { duration: 2, repeat: Infinity, delay }
            }}
        >
            <Icon className="w-6 h-6" />
            <span className="text-[10px] font-mono tracking-wider">{label}</span>
        </motion.div>
    )
}

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// ============================================================================
// CODE CONTENT - Your skills as a config file
// ============================================================================

const codeContent = `# ML Engineer Technical Stack
# Last updated: 2026

[profile]
name = "Sai Kiran Reddy Gorla"
role = "Machine Learning Engineer II"
company = "Amazon"
focus = ["GenAI", "RAG Systems", "MLOps"]

[ai_stack]
llms = ["Llama-3", "Mistral", "Claude", "GPT-4o"]
frameworks = ["LangChain", "LangGraph"]
platforms = ["AWS Bedrock", "SageMaker"]
techniques = ["RAG", "CoT Prompting", "Few-Shot"]

[engineering]
languages = ["Python", "C++", "SQL"]
ml_frameworks = ["PyTorch", "TensorFlow"]
apis = ["FastAPI", "Redis", "gRPC"]

[infrastructure]
cloud = ["AWS", "EKS", "Lambda"]
containers = ["Docker", "Kubernetes"]
iac = ["Terraform", "CloudFormation"]
monitoring = ["CloudWatch", "Prometheus"]

[data]
processing = ["Spark", "Kafka"]
storage = ["Snowflake", "S3", "DynamoDB"]
vector_dbs = ["Pinecone", "Weaviate"]

[visualization]
dashboards = ["Grafana", "QuickSight", "Tableau", "PowerBI"]
notebooks = ["Jupyter", "SageMaker Studio"]
diagrams = ["Mermaid", "Excalidraw"]`;

// ============================================================================
// SYNTAX HIGHLIGHTING
// ============================================================================

interface TokenSpan {
    text: string;
    className: string;
}

function tokenizeLine(line: string): TokenSpan[] {
    const tokens: TokenSpan[] = [];

    // Comment lines
    if (line.trim().startsWith('#')) {
        return [{ text: line, className: 'text-gray-500 italic' }];
    }

    // Section headers [section]
    if (line.trim().startsWith('[') && line.trim().endsWith(']')) {
        return [{ text: line, className: 'text-violet-400 font-semibold' }];
    }

    // Key-value pairs
    const kvMatch = line.match(/^(\s*)(\w+)(\s*=\s*)(.*)/);
    if (kvMatch) {
        const [, indent, key, equals, value] = kvMatch;
        tokens.push({ text: indent, className: '' });
        tokens.push({ text: key, className: 'text-cyan-400' });
        tokens.push({ text: equals, className: 'text-gray-400' });

        // Parse value
        if (key === "name") {
            tokens.push({ text: value, className: 'text-gray-500 font-bold' });
        } else if (value.startsWith('[')) {
            // Array value
            tokens.push({ text: value, className: 'text-emerald-400' });
        } else if (value.startsWith('"')) {
            // String value
            tokens.push({ text: value, className: 'text-amber-400' });
        } else {
            tokens.push({ text: value, className: 'text-white' });
        }
        return tokens;
    }

    return [{ text: line, className: 'text-gray-300' }];
}

// ============================================================================
// TYPE WRITER HOOK
// ============================================================================

// ============================================================================
// TYPE WRITER HOOK
// ============================================================================

function useTypewriter(text: string, speed: number = 5, startDelay: number = 500) {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);
    const [trigger, setTrigger] = useState(0); // Reset trigger

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        let charIndex = 0;
        setDisplayedText(''); // Clear on trigger change
        setIsComplete(false);

        const startTyping = () => {
            const type = () => {
                if (charIndex < text.length) {
                    setDisplayedText(text.slice(0, charIndex + 1));
                    charIndex++;
                    const variance = Math.random() * 10;
                    timeout = setTimeout(type, speed + variance);
                } else {
                    setIsComplete(true);
                }
            };
            type();
        };

        const delayTimeout = setTimeout(startTyping, startDelay);

        return () => {
            clearTimeout(delayTimeout);
            clearTimeout(timeout);
        };
    }, [text, speed, startDelay, trigger]);

    const reset = () => setTrigger(prev => prev + 1);

    return { displayedText, isComplete, reset };
}

// ============================================================================
// CODE LINE COMPONENT
// ============================================================================

function CodeLine({ line, lineNumber }: { line: string; lineNumber: number }) {
    const tokens = tokenizeLine(line);

    return (
        <div className="flex group hover:bg-white/5 transition-colors">
            <span className="w-10 text-right pr-4 text-gray-600 select-none text-sm font-mono">
                {lineNumber}
            </span>
            <span className="flex-1 font-mono text-sm leading-relaxed">
                {tokens.map((token, idx) => (
                    <span key={idx} className={token.className}>
                        {token.text}
                    </span>
                ))}
            </span>
        </div>
    );
}

// ... EditorTab Component (unchanged) ...

// ============================================================================
// EDITOR TAB COMPONENT
// ============================================================================

function EditorTab({ name, active, icon }: { name: string; active: boolean; icon: string }) {
    return (
        <div
            className={`
        flex items-center gap-2 px-4 py-2 text-sm font-mono
        border-r border-gray-800
        ${active
                    ? 'bg-[#1e1e2e] text-white border-t-2 border-t-emerald-500'
                    : 'bg-[#181825] text-gray-500 hover:text-gray-300'
                }
      `}
        >
            <span>{icon}</span>
            <span>{name}</span>
            {active && <span className="ml-2 text-gray-600">×</span>}
        </div>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function CodeEditorSkills() {
    const { displayedText, isComplete, reset } = useTypewriter(codeContent, 3, 800);
    const lines = displayedText.split('\n');
    const [hoveredVar, setHoveredVar] = useState<string | null>(null);

    return (
        <section id="skills" className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 text-center"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-2">
                        Technical Stack
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto mb-4" />
                    <p className="text-gray-400 font-mono text-sm">
                        ~/skills/config.toml
                    </p>
                </motion.div>

                {/* Code Editor Window */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.3 }} // Restart on re-entry
                    onViewportEnter={() => reset()} // Auto-start/reset on view
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Window Chrome */}
                    {/* Window Chrome */}
                    <div
                        className="bg-[#181825] rounded-t-xl border border-gray-800 border-b-0"
                    >
                        {/* Title Bar */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
                            {/* Traffic Lights */}
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500" />
                            </div>

                            {/* File Path */}
                            <div className="text-sm font-mono text-gray-500">
                                ~/portfolio/skills/config.toml
                            </div>

                            {/* Spacer */}
                            <div className="w-16" />
                        </div>

                        {/* Tabs */}
                        <div className="flex bg-[#11111b]">
                            <EditorTab name="config.toml" active={true} icon="📄" />
                            <EditorTab name="resume.json" active={false} icon="📋" />
                            <EditorTab name="projects.md" active={false} icon="📁" />
                        </div>
                    </div>

                    {/* Editor Content */}
                    <div
                        className="bg-[#1e1e2e] rounded-b-xl border border-gray-800 border-t-0 overflow-hidden cursor-text"
                    >
                        {/* Code Area */}
                        <div className="p-4 overflow-x-auto max-h-[500px] overflow-y-auto scrollbar-thick scrollbar-thumb-gray-700 scrollbar-track-transparent">
                            <div className="min-w-max">
                                {lines.map((line, idx) => (
                                    <CodeLine key={idx} line={line} lineNumber={idx + 1} />
                                ))}

                                {/* Cursor */}
                                {!isComplete && (
                                    <motion.span
                                        animate={{ opacity: [1, 0] }}
                                        transition={{ duration: 0.5, repeat: Infinity }}
                                        className="inline-block w-2 h-5 bg-emerald-400 ml-2 align-middle"
                                    />
                                )}
                            </div>
                        </div>

                        {/* Status Bar */}
                        <div className="flex items-center justify-between px-4 py-2 bg-[#181825] border-t border-gray-800 text-xs font-mono text-gray-500">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                    TOML
                                </span>
                                <span>UTF-8</span>
                                <span>LF</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span>Ln {lines.length}, Col {lines[lines.length - 1]?.length || 0}</span>
                                <span className="text-emerald-400">✓ Synced</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Skill Highlights - Interactive chips */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isComplete ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-8 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto"
                >
                    {["GenAI", "RAG", "LangGraph", "PyTorch", "AWS", "Kubernetes", "Llama-3"].map((skill) => (
                        <span
                            key={skill}
                            className="px-3 py-1.5 text-sm font-mono bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all cursor-default"
                        >
                            {skill}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

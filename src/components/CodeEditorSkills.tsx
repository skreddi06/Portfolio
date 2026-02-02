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

const resumeContent = `{
  "info": {
    "name": "Sai Kiran Reddy Gorla",
    "title": "Machine Learning Engineer II",
    "location": "Seattle, WA"
  },
  "summary": "Building scalable Agentic AI systems that drive real business value. Passionate about MLOps and making LLMs reason, not just hallucinate.",
  "experience": [
    {
      "company": "Amazon",
      "role": "ML Engineer II",
      "years": "2025-Present",
      "highlight": "Unlocked $2B+ value via Agentic AI safety audits."
    },
    {
      "company": "McKesson",
      "role": "Machine Learning Engineer",
      "years": "2024-2025",
      "highlight": "Optimized clinical inference pipelines."
    }
  ],
  "education": {
    "degree": "Masters in Computer Science",
    "university": "University of Central Missouri"
  }
}`;

const projectsContent = `# Featured Projects

## 1. LLM Autopilot
> Self-healing infrastructure that sees the future.
- **Stack:** Python, PyTorch, Ray Serve, vLLM
- **Impact:** 99.9% Goodput achieved via Reinforcement Learning.

## 2. Stock Sentiment Predictor
> Predicting market movements via Twitter analysis.
- **Stack:** BERT, LSTM, Twitter API
- **Impact:** 89% Accuracy in trend prediction.

## 3. The Job Sniper
> Chrome extension for intelligent job tracking.
- **Stack:** FastAPI, Docker, Streamlit
- **Status:** Active User Base growing.

*Click the "Projects" section below for full case studies.*`;

const fileMap: Record<string, string> = {
    "config.toml": codeContent,
    "resume.json": resumeContent,
    "projects.md": projectsContent
};

// ============================================================================
// SYNTAX HIGHLIGHTING
// ============================================================================

interface TokenSpan {
    text: string;
    className: string;
}

function tokenizeLine(line: string, fileName: string): TokenSpan[] {
    const tokens: TokenSpan[] = [];
    const ext = fileName.split('.').pop();

    // TOML Highlighting
    if (ext === 'toml') {
        if (line.trim().startsWith('#')) return [{ text: line, className: 'text-gray-500 italic' }];
        if (line.trim().startsWith('[') && line.trim().endsWith(']')) return [{ text: line, className: 'text-violet-400 font-semibold' }];
        
        const kvMatch = line.match(/^(\s*)(\w+)(\s*=\s*)(.*)/);
        if (kvMatch) {
            const [, indent, key, equals, value] = kvMatch;
            tokens.push({ text: indent, className: '' });
            tokens.push({ text: key, className: 'text-cyan-400' });
            tokens.push({ text: equals, className: 'text-gray-400' });
            if (key === "name") tokens.push({ text: value, className: 'text-emerald-400 font-bold' });
            else if (value.startsWith('[')) tokens.push({ text: value, className: 'text-emerald-400' });
            else if (value.startsWith('"')) tokens.push({ text: value, className: 'text-amber-400' });
            else tokens.push({ text: value, className: 'text-white' });
            return tokens;
        }
    }

    // JSON Highlighting
    if (ext === 'json') {
        if (line.includes(':')) {
            const parts = line.split(':');
            const keyPart = parts[0];
            const valPart = parts.slice(1).join(':');
            tokens.push({ text: keyPart, className: 'text-cyan-400' });
            tokens.push({ text: ':', className: 'text-gray-400' });
            tokens.push({ text: valPart, className: 'text-amber-400' });
            return tokens;
        }
        if (line.includes('{') || line.includes('}') || line.includes('[') || line.includes(']')) {
             return [{ text: line, className: 'text-yellow-400' }];
        }
    }

    // Markdown Highlighting
    if (ext === 'md') {
        if (line.startsWith('#')) return [{ text: line, className: 'text-violet-400 font-bold' }];
        if (line.startsWith('>')) return [{ text: line, className: 'text-gray-500 italic border-l-2 border-gray-700 pl-2' }];
        if (line.startsWith('-')) return [{ text: line, className: 'text-emerald-400' }];
        if (line.startsWith('*')) return [{ text: line, className: 'text-blue-400 italic' }];
    }

    return [{ text: line, className: 'text-gray-300' }];
}

// ============================================================================
// TYPE WRITER HOOK
// ============================================================================

function useTypewriter(text: string, speed: number = 1, startDelay: number = 0, triggerReset: any) {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        let charIndex = 0;
        setDisplayedText('');
        setIsComplete(false);

        const startTyping = () => {
            const type = () => {
                if (charIndex < text.length) {
                    setDisplayedText(text.slice(0, charIndex + 1));
                    charIndex++;
                    // Faster typing for JSON/MD
                    const currentSpeed = speed; 
                    timeout = setTimeout(type, currentSpeed);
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
    }, [text, speed, startDelay, triggerReset]);

    return { displayedText, isComplete };
}

// ============================================================================
// CODE LINE COMPONENT
// ============================================================================

function CodeLine({ line, lineNumber, fileName }: { line: string; lineNumber: number; fileName: string }) {
    const tokens = tokenizeLine(line, fileName);
    return (
        <div className="flex group hover:bg-white/5 transition-colors">
            <span className="w-10 text-right pr-4 text-gray-600 select-none text-sm font-mono">
                {lineNumber}
            </span>
            <span className="flex-1 font-mono text-sm leading-relaxed whitespace-pre">
                {tokens.map((token, idx) => (
                    <span key={idx} className={token.className}>
                        {token.text}
                    </span>
                ))}
            </span>
        </div>
    );
}

// ============================================================================
// EDITOR TAB COMPONENT
// ============================================================================

function EditorTab({ name, active, icon, onClick }: { name: string; active: boolean; icon: string; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`
        flex items-center gap-2 px-4 py-2 text-sm font-mono transition-colors
        border-r border-gray-800 outline-none
        ${active
                    ? 'bg-[#1e1e2e] text-white border-t-2 border-t-emerald-500'
                    : 'bg-[#181825] text-gray-500 hover:text-gray-300 hover:bg-[#1e1e2e]/50'
                }
      `}
        >
            <span>{icon}</span>
            <span>{name}</span>
            {active && <span className="ml-2 text-gray-400 text-xs hover:text-white rounded-full p-0.5 hover:bg-white/10">×</span>}
        </button>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function CodeEditorSkills() {
    const [activeFile, setActiveFile] = useState("config.toml");
    const [resetTrigger, setResetTrigger] = useState(0); // Force re-type on tab switch
    
    const currentContent = fileMap[activeFile];
    const { displayedText, isComplete } = useTypewriter(currentContent, 0.5, 0, resetTrigger);
    
    const lines = displayedText.split('\n');

    const handleTabClick = (fileName: string) => {
        if (activeFile !== fileName) {
            setActiveFile(fileName);
            setResetTrigger(prev => prev + 1);
        }
    };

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
                        ~/portfolio/skills/{activeFile}
                    </p>
                </motion.div>

                {/* Code Editor Window */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Window Chrome */}
                    <div className="bg-[#181825] rounded-t-xl border border-gray-800 border-b-0">
                        {/* Title Bar */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500" />
                            </div>
                            <div className="text-sm font-mono text-gray-500">
                                {activeFile}
                            </div>
                            <div className="w-16" />
                        </div>

                        {/* Tabs */}
                        <div className="flex bg-[#11111b] overflow-x-auto">
                            <EditorTab 
                                name="config.toml" 
                                active={activeFile === "config.toml"} 
                                icon="📄" 
                                onClick={() => handleTabClick("config.toml")} 
                            />
                            <EditorTab 
                                name="resume.json" 
                                active={activeFile === "resume.json"} 
                                icon="📋" 
                                onClick={() => handleTabClick("resume.json")} 
                            />
                            <EditorTab 
                                name="projects.md" 
                                active={activeFile === "projects.md"} 
                                icon="📁" 
                                onClick={() => handleTabClick("projects.md")} 
                            />
                        </div>
                    </div>

                    {/* Editor Content */}
                    <div className="bg-[#1e1e2e] rounded-b-xl border border-gray-800 border-t-0 overflow-hidden cursor-text min-h-[500px]">
                        <div className="p-4 overflow-x-auto max-h-[500px] overflow-y-auto scrollbar-thick scrollbar-thumb-gray-700 scrollbar-track-transparent">
                            <div className="min-w-max">
                                {lines.map((line, idx) => (
                                    <CodeLine key={idx} line={line} lineNumber={idx + 1} fileName={activeFile} />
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
                        <div className="flex items-center justify-between px-4 py-2 bg-[#181825] border-t border-gray-800 text-xs font-mono text-gray-500 mt-auto">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                    {activeFile.split('.').pop()?.toUpperCase()}
                                </span>
                                <span>UTF-8</span>
                                <span>LF</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span>Ln {lines.length}, Col {lines[lines.length - 1]?.length || 0}</span>
                                <span className={isComplete ? "text-emerald-400" : "text-yellow-400"}>
                                    {isComplete ? "✓ Synced" : "⟳ Typing..."}
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Skill Highlights - Interactive chips */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }} // Always visible now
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

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot } from "lucide-react";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
        { sender: "bot", text: "Hello! I am Kiran's AI Assistant. Ask me anything about his work!" }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        const userText = input;
        setMessages((prev) => [...prev, { sender: "user", text: userText }]);
        setInput("");

        // Smart Router Logic (Client-Side "Brain")
        setTimeout(() => {
            let response = "I'm not sure about that. Try asking about 'Experience', 'Projects', or 'Contact'.";
            const lowerInput = userText.toLowerCase();

            if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
                response = "Hi there! I'm Kiran's portfolio assistant. Ask me about his 'Amazon work', 'Tech Stack', or 'Availability'.";
            } else if (lowerInput.includes("amazon") || lowerInput.includes("work") || lowerInput.includes("experience")) {
                response = "At Amazon, Kiran optimized LLM inference reducing latency by 35% and built a Multi-Agent system for safety audits. That's a $2B+ impact area.";
            } else if (lowerInput.includes("contact") || lowerInput.includes("email") || lowerInput.includes("hire")) {
                response = "You can reach Kiran at skreddi06@gmail.com. Or just scroll to the bottom to use the terminal form!";
            } else if (lowerInput.includes("stack") || lowerInput.includes("tech") || lowerInput.includes("skill")) {
                response = "Kiran is heavy on: Python, PyTorch, AWS (Bedrock/SageMaker), LangGraph, and Next.js for the frontend.";
            } else if (lowerInput.includes("agent") || lowerInput.includes("rag")) {
                response = "Agentic AI is his specialty. He uses LangGraph for orchestration and builds RAG systems that actually reason, not just retrieve.";
            }

            setMessages((prev) => [...prev, { sender: "bot", text: response }]);
        }, 600);
    };

    return (
        <>
            {/* Floating Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-8 right-8 p-4 rounded-full bg-primary text-[#0a0f1c] shadow-[0_0_20px_rgba(52,211,153,0.5)] z-50 ${isOpen ? 'hidden' : 'block'}`}
            >
                <MessageSquare className="w-6 h-6" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-8 right-8 w-[350px] md:w-[400px] h-[500px] bg-[#0c1221] border border-white/10 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Bot className="w-5 h-5 text-primary" />
                                <span className="font-mono text-sm text-white font-bold">Kiran_AI_Bot</span>
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-sm custom-scrollbar">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`p-3 rounded-xl max-w-[80%] ${msg.sender === "user"
                                            ? "bg-primary/20 text-white border border-primary/20 rounded-tr-none"
                                            : "bg-white/10 text-gray-300 border border-white/5 rounded-tl-none"
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-white/5 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask about AI Agents..."
                                className="flex-1 bg-[#0a0f1c] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-primary/50"
                            />
                            <button
                                onClick={handleSend}
                                className="p-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

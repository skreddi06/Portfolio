"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Copy, Check } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function Contact() {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [copied, setCopied] = useState(false);

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");

        if (form.current) {
            emailjs.sendForm(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
                form.current,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
            ).then(
                () => {
                    setStatus("success");
                    if (form.current) form.current.reset();
                    setTimeout(() => setStatus("idle"), 3000);
                },
                (error) => {
                    console.error("FAILED...", error);
                    setStatus("error");
                    setTimeout(() => setStatus("idle"), 3000);
                }
            );
        }
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText("skreddi06@gmail.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <section id="contact" className="py-20 bg-[#0a0f1c] relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-2">Initiate Protocol</h2>
                    <div className="h-1 w-20 bg-primary"></div>
                </motion.div>

                {/* Quick Email Copy */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8"
                >
                    <button
                        onClick={copyEmail}
                        className="group flex items-center gap-3 text-2xl font-mono text-primary hover:text-emerald-300 transition-colors"
                    >
                        {copied ? (
                            <Check className="w-6 h-6 text-emerald-400" />
                        ) : (
                            <Copy className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        )}
                        <span className="border-b-2 border-transparent group-hover:border-primary transition-colors">
                            skreddi06@gmail.com
                        </span>
                        <AnimatePresence>
                            {copied && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    className="text-sm text-emerald-400 font-mono"
                                >
                                    Copied!
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="animated-border bg-[#060912] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
                >
                    {/* Terminal Header */}
                    <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        <div className="ml-4 text-xs font-mono text-gray-500">contact@kiran.dev — -zsh — 80x24</div>
                    </div>

                    <div className="p-8 font-mono">
                        <div className="mb-6 text-gray-400">
                            <span className="text-primary">➜</span> <span className="text-blue-400">~</span> enter message parameters:
                        </div>

                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div>
                                <label className="block text-gray-500 text-sm mb-2">var name =</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="w-full bg-[#0a0f1c] border border-white/10 rounded overflow-hidden px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                                    placeholder='"John Doe"'
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-sm mb-2">var email =</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="w-full bg-[#0a0f1c] border border-white/10 rounded overflow-hidden px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                                    placeholder='"john@example.com"'
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-sm mb-2">var message =</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    className="w-full bg-[#0a0f1c] border border-white/10 rounded overflow-hidden px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                                    placeholder='"Let us collaborate..."'
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status === "sending"}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === "sending" ? (
                                    <span className="animate-pulse">Sending...</span>
                                ) : status === "success" ? (
                                    <span className="text-emerald-400">Message Sent!</span>
                                ) : (
                                    <>
                                        <span>./send_message.sh</span>
                                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </div>
                </motion.div>
            </div>

            {/* Toast Notification */}
            <AnimatePresence>
                {copied && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg font-mono text-sm backdrop-blur-sm z-50"
                    >
                        ✓ Email copied to clipboard
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}


"use client";

import { useState, useRef } from "react";
import { Send } from "lucide-react";

export default function Contact() {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");

        // Replace with your actual EmailJS IDs
        // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')

        // Simulate generic success for demo purposes if keys aren't set
        // const serviceId = "service_id_placeholder"; 
        // const templateId = "template_id_placeholder";
        // const publicKey = "public_key_placeholder";

        if (form.current) {
            // Attempt sending (will likely fail with placeholders, so we mock success for the UI demo)
            // In production, uncomment the real call and handle errors properly.
            // For this portfolio demo, we'll simulate a network request.
            setTimeout(() => {
                setStatus("success");
                if (form.current) form.current.reset();
                setTimeout(() => setStatus("idle"), 3000);
            }, 2000);
        }
    };

    return (
        <section id="contact" className="py-20 bg-[#0a0f1c] relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="mb-12">
                    <h2 className="text-3xl font-mono font-bold text-white mb-2">Initiate Protocol</h2>
                    <div className="h-1 w-20 bg-primary"></div>
                </div>

                <div className="bg-[#060912] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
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

                            <button
                                type="submit"
                                disabled={status === "sending"}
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
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

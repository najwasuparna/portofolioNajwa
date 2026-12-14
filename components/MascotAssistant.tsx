"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, Sparkles, ArrowDownRight } from "lucide-react";

interface Message {
    id: string;
    sender: "bot" | "user";
    text: string;
    timestamp: string;
    quickPrompts?: string[];
}

interface ContextItem {
    title?: string;
    description?: string;
    tech_stack?: string[] | string;
    role?: string;
    company?: string;
    period?: string;
    issuer?: string;
    year?: string;
    category?: string;
    name?: string;
}

export interface PortfolioAssistantProps {
    portfolioContext?: {
        projects?: ContextItem[] | null;
        experiences?: ContextItem[] | null;
        certifications?: ContextItem[] | null;
        skills?: ContextItem[] | null;
    };
}

const initialQuickPrompts = [
    "Apa saja proyek AI & riset Najwa?",
    "Ceritakan pengalaman & organisasi Najwa",
    "Sertifikasi apa saja yang dimiliki?",
    "Bagaimana cara mengunduh CV & kontak?",
];

function formatMessageText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={index} className="font-bold text-slate-950">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        return <span key={index}>{part}</span>;
    });
}

export default function MascotAssistant({
    portfolioContext,
}: PortfolioAssistantProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [showBubble, setShowBubble] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const getTimeNow = () =>
        new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
        });

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowBubble(true);
        }, 2200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (messages.length === 0) {
            setMessages([
                {
                    id: "welcome",
                    sender: "bot",
                    text: "Hai, aku Miko! 🐾 Asisten AI di portofolio Najwa Handaria Suparna. Kamu bisa tanya seputar proyek, sertifikasi, pengalaman Najwa, atau tanya topik umum seputar AI & teknologi!",
                    timestamp: getTimeNow(),
                    quickPrompts: initialQuickPrompts,
                },
            ]);
        }
    }, [messages.length]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping, isOpen]);

    const scrollToSection = (sectionId: string) => {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const handleSendMessage = async (rawText: string) => {
        const text = rawText.trim();
        if (!text || isTyping) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            sender: "user",
            text,
            timestamp: getTimeNow(),
        };

        const updatedHistory = [...messages, userMsg];
        setMessages(updatedHistory);
        setInputValue("");
        setIsTyping(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: text,
                    history: updatedHistory.map((m) => ({
                        sender: m.sender,
                        text: m.text,
                    })),
                    portfolioContext,
                }),
            });

            const data = await res.json();
            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                sender: "bot",
                text:
                    data.reply ||
                    "Maaf, aku belum bisa memproses pesan itu sekarang. Coba lagi sebentar ya!",
                timestamp: getTimeNow(),
            };

            setMessages((prev) => [...prev, botMsg]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: (Date.now() + 1).toString(),
                    sender: "bot",
                    text: "Koneksi ke Miko sedang terputus sebentar. Pastikan internetmu aktif lalu coba lagi ya! 🐾",
                    timestamp: getTimeNow(),
                },
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Jendela Chat AI */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 28, scale: 0.93 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 28, scale: 0.93 }}
                        transition={{ type: "spring", stiffness: 280, damping: 24 }}
                        className="pointer-events-auto w-[335px] sm:w-[385px] h-[515px] mb-3.5 rounded-[28px] bg-white/90 border-2 border-[#EFA8E4]/85 shadow-[0_20px_55px_rgba(239,168,228,0.28)] ring-1 ring-slate-900/5 backdrop-blur-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header Chat */}
                        <div className="px-5 py-3.5 bg-gradient-to-r from-white via-[#F8E1F4]/45 to-[#97E5EF]/30 border-b border-slate-200/70 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative w-11 h-11 rounded-full bg-gradient-to-b from-[#F8E1F4] to-white border border-[#EFA8E4] flex items-center justify-center overflow-hidden shadow-xs">
                                    <img
                                        src="/mascot-ai.png"
                                        alt="Miko AI"
                                        className="w-10 h-10 object-contain mt-0.5"
                                    />
                                    <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5">
                                        <h4 className="text-sm font-bold text-slate-900">
                                            Miko
                                        </h4>
                                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100/90 px-2 py-0.5 rounded-full">
                                            <Sparkles className="w-2.5 h-2.5" />
                                            AI ONLINE
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 font-medium">
                                        Asisten Portofolio Najwa
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Tutup chat"
                                className="w-8 h-8 rounded-full bg-white/80 hover:bg-[#EFA8E4]/40 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Pintasan Navigasi Cepat */}
                        <div className="px-4 py-2 bg-white/70 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                            <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                                Lompat ke:
                            </span>
                            {[
                                { label: "Projects", id: "projects" },
                                { label: "Certifications", id: "certifications" },
                                { label: "Gallery", id: "gallery" },
                                { label: "Contact", id: "contact" },
                            ].map((nav) => (
                                <button
                                    key={nav.id}
                                    type="button"
                                    onClick={() => scrollToSection(nav.id)}
                                    className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#97E5EF]/35 hover:bg-[#97E5EF]/70 text-slate-800 transition-colors shrink-0 cursor-pointer"
                                >
                                    {nav.label}
                                    <ArrowDownRight className="w-2.5 h-2.5" />
                                </button>
                            ))}
                        </div>

                        {/* Area Percakapan */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-slate-50/40 to-[#F8E1F4]/15">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex flex-col ${msg.sender === "user"
                                            ? "items-end"
                                            : "items-start"
                                        }`}
                                >
                                    <div className="flex gap-2 max-w-[86%] items-end">
                                        {msg.sender === "bot" && (
                                            <div className="w-7 h-7 rounded-full bg-[#F8E1F4] border border-[#EFA8E4] flex items-center justify-center overflow-hidden shrink-0 mb-0.5">
                                                <img
                                                    src="/mascot-ai.png"
                                                    alt="Miko"
                                                    className="w-6 h-6 object-contain"
                                                />
                                            </div>
                                        )}
                                        <div
                                            className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs whitespace-pre-line ${msg.sender === "user"
                                                    ? "bg-[#EFA8E4] text-slate-950 font-medium rounded-br-xs"
                                                    : "bg-white border border-slate-200/80 text-slate-800 rounded-bl-xs"
                                                }`}
                                        >
                                            {formatMessageText(msg.text)}
                                        </div>
                                    </div>
                                    <span className="text-[9px] text-slate-400 mt-1 px-1">
                                        {msg.timestamp}
                                    </span>

                                    {/* Pertanyaan Cepat di Pesan Pembuka */}
                                    {msg.sender === "bot" && msg.quickPrompts && (
                                        <div className="flex flex-wrap gap-1.5 mt-2 ml-9">
                                            {msg.quickPrompts.map((prompt) => (
                                                <button
                                                    key={prompt}
                                                    type="button"
                                                    onClick={() =>
                                                        handleSendMessage(prompt)
                                                    }
                                                    className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white hover:bg-[#F8E1F4]/60 text-slate-700 hover:text-[#b84da6] border border-slate-200 hover:border-[#EFA8E4] shadow-2xs transition-all text-left cursor-pointer"
                                                >
                                                    {prompt}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Indikator AI Sedang Mengetik */}
                            {isTyping && (
                                <div className="flex gap-2 items-center">
                                    <div className="w-7 h-7 rounded-full bg-[#F8E1F4] border border-[#EFA8E4] flex items-center justify-center overflow-hidden shrink-0">
                                        <img
                                            src="/mascot-ai.png"
                                            alt="Miko"
                                            className="w-6 h-6 object-contain"
                                        />
                                    </div>
                                    <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-xs px-4 py-2.5 text-xs text-slate-500 flex gap-1.5 items-center">
                                        <span
                                            className="w-1.5 h-1.5 bg-[#d675c8] rounded-full animate-bounce"
                                            style={{ animationDelay: "0ms" }}
                                        />
                                        <span
                                            className="w-1.5 h-1.5 bg-[#d675c8] rounded-full animate-bounce"
                                            style={{ animationDelay: "150ms" }}
                                        />
                                        <span
                                            className="w-1.5 h-1.5 bg-[#d675c8] rounded-full animate-bounce"
                                            style={{ animationDelay: "300ms" }}
                                        />
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Kolom Input */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSendMessage(inputValue);
                            }}
                            className="p-3 bg-white/95 border-t border-slate-200/70 flex items-center gap-2"
                        >
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Tanya tentang Najwa atau topik AI..."
                                className="flex-1 px-4 py-2 rounded-full text-xs bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#EFA8E4] focus:ring-2 focus:ring-[#EFA8E4]/25 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim() || isTyping}
                                aria-label="Kirim pesan"
                                className="w-9 h-9 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 disabled:opacity-45 flex items-center justify-center shadow-xs transition-colors shrink-0 cursor-pointer"
                            >
                                <Send className="w-3.5 h-3.5" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Maskot Melayang & Speech Bubble */}
            <div className="pointer-events-auto flex items-center gap-2.5 relative">
                <AnimatePresence>
                    {!isOpen && showBubble && (
                        <motion.div
                            initial={{ opacity: 0, x: 16, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 16, scale: 0.9 }}
                            onClick={() => {
                                setIsOpen(true);
                                setShowBubble(false);
                            }}
                            className="cursor-pointer bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold px-4 py-2 rounded-2xl rounded-br-xs shadow-lg border border-white/10 whitespace-nowrap relative flex items-center gap-2"
                        >
                            <span>Hai, aku Miko! Tanya yuk 🐾</span>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowBubble(false);
                                }}
                                aria-label="Tutup sapaan"
                                className="text-slate-400 hover:text-white cursor-pointer"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                            <div className="absolute -bottom-1 right-4 w-2.5 h-2.5 bg-slate-900/95 rotate-45" />
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    type="button"
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                        setIsOpen((prev) => !prev);
                        setShowBubble(false);
                    }}
                    aria-label="Buka asisten virtual Miko"
                    className={`relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(239,168,228,0.35)] transition-all duration-300 cursor-pointer ${isOpen
                            ? "bg-[#EFA8E4] border-2 border-white"
                            : "bg-white/95 backdrop-blur-md hover:bg-[#F8E1F4]/60 border-2 border-[#EFA8E4]"
                        }`}
                >
                    <img
                        src="/mascot-ai.png"
                        alt="Miko Assistant"
                        className="w-14 h-14 sm:w-15 sm:h-15 object-contain mt-1"
                    />
                    {!isOpen && (
                        <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white" />
                        </span>
                    )}
                </motion.button>
            </div>
        </div>
    );
}
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, Sparkles } from "lucide-react";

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
    "Proyek AI & Riset",
    "Pengalaman & Organisasi",
    "Sertifikasi & CV",
];

function formatMessageText(text: string, isUser = false) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong
                    key={index}
                    className={`font-bold ${isUser ? "text-white" : "text-slate-950"}`}
                >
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
                    text: "Hai, aku Miko! 🐾 Tanya apa saja seputar proyek, pengalaman, sertifikasi, atau CV Najwa ya!",
                    timestamp: getTimeNow(),
                    quickPrompts: initialQuickPrompts,
                },
            ]);
        }
    }, [messages.length]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping, isOpen]);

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
            {/* Jendela Chat AI (Clear Frosted Glass) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 24, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.94 }}
                        transition={{ type: "spring", stiffness: 290, damping: 25 }}
                        className="pointer-events-auto w-[335px] sm:w-[375px] h-[465px] mb-3.5 rounded-[28px] bg-white/55 backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(15,23,42,0.10)] ring-1 ring-slate-900/5 flex flex-col overflow-hidden"
                    >
                        {/* Header Chat */}
                        <div className="px-4 py-3.5 bg-white/40 backdrop-blur-md border-b border-white/60 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative w-10 h-10 rounded-full bg-white/75 border border-white/90 flex items-center justify-center overflow-hidden shadow-2xs">
                                    <img
                                        src="/mascot-ai.png"
                                        alt="Miko AI"
                                        className="w-9 h-9 object-contain mt-0.5"
                                    />
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5">
                                        <h4 className="text-sm font-bold text-slate-900">
                                            Miko
                                        </h4>
                                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-700 bg-white/70 border border-white/90 px-2 py-0.5 rounded-full">
                                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" />
                                            AI ONLINE
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-slate-600/90">
                                        Asisten Portofolio Najwa
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Tutup chat"
                                className="w-8 h-8 rounded-full bg-white/60 hover:bg-white/95 border border-white/80 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Area Percakapan */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-transparent">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex flex-col ${msg.sender === "user"
                                            ? "items-end"
                                            : "items-start"
                                        }`}
                                >
                                    <div
                                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${msg.sender === "user"
                                                ? "bg-slate-900/85 backdrop-blur-md text-white font-medium rounded-br-xs border border-white/15 shadow-xs"
                                                : "bg-white/75 backdrop-blur-md border border-white/85 text-slate-800 rounded-bl-xs shadow-2xs"
                                            }`}
                                    >
                                        {formatMessageText(
                                            msg.text,
                                            msg.sender === "user"
                                        )}
                                    </div>
                                    <span className="text-[9px] text-slate-500/80 mt-1 px-1">
                                        {msg.timestamp}
                                    </span>

                                    {/* Chip Pertanyaan Cepat */}
                                    {msg.sender === "bot" &&
                                        msg.quickPrompts &&
                                        messages.length === 1 && (
                                            <div className="flex flex-wrap gap-1.5 mt-2">
                                                {msg.quickPrompts.map(
                                                    (prompt) => (
                                                        <button
                                                            key={prompt}
                                                            type="button"
                                                            onClick={() =>
                                                                handleSendMessage(
                                                                    prompt
                                                                )
                                                            }
                                                            className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-white/65 hover:bg-white/95 backdrop-blur-md text-slate-700 hover:text-slate-950 border border-white/90 hover:border-slate-300/70 shadow-2xs transition-all cursor-pointer"
                                                        >
                                                            {prompt}
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        )}
                                </div>
                            ))}

                            {/* Indikator AI Sedang Mengetik */}
                            {isTyping && (
                                <div className="flex items-start">
                                    <div className="bg-white/75 backdrop-blur-md border border-white/85 rounded-2xl rounded-bl-xs px-4 py-2.5 flex gap-1.5 items-center shadow-2xs">
                                        <span
                                            className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"
                                            style={{ animationDelay: "0ms" }}
                                        />
                                        <span
                                            className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"
                                            style={{ animationDelay: "150ms" }}
                                        />
                                        <span
                                            className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"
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
                            className="p-3 bg-white/45 backdrop-blur-md border-t border-white/60 flex items-center gap-2"
                        >
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Tanya tentang Najwa atau topik AI..."
                                className="flex-1 px-4 py-2 rounded-full text-xs bg-white/70 focus:bg-white/95 border border-white/90 focus:border-slate-300 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim() || isTyping}
                                aria-label="Kirim pesan"
                                className="w-9 h-9 rounded-full bg-slate-900/85 hover:bg-slate-900 text-white disabled:opacity-35 flex items-center justify-center shadow-xs transition-colors shrink-0 cursor-pointer"
                            >
                                <Send className="w-3.5 h-3.5" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Maskot Melayang & Speech Bubble (Selalu Tampil) */}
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
                            className="cursor-pointer bg-slate-900/85 backdrop-blur-xl text-white text-xs font-medium px-4 py-2 rounded-2xl rounded-br-xs shadow-lg border border-white/15 whitespace-nowrap relative flex items-center gap-2"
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
                            <div className="absolute -bottom-1 right-4 w-2.5 h-2.5 bg-slate-900/85 rotate-45" />
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    type="button"
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                        setIsOpen((prev) => !prev);
                        setShowBubble(false);
                    }}
                    aria-label="Buka asisten virtual Miko"
                    className={`relative w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full flex items-center justify-center backdrop-blur-2xl border border-white/90 shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/5 transition-all duration-300 cursor-pointer ${isOpen
                            ? "bg-white/85 ring-slate-900/15"
                            : "bg-white/65 hover:bg-white/90"
                        }`}
                >
                    <img
                        src="/mascot-ai.png"
                        alt="Miko Assistant"
                        className="w-14 h-14 object-contain mt-1"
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
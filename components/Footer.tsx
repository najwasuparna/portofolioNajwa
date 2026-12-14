"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";

export default function Footer() {
    return (
        <footer
            id="contact"
            className="relative border-t border-slate-200/90 bg-white mt-12"
        >
            <div className="max-w-6xl mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="p-8 md:p-12 rounded-3xl bg-[#F8E1F4]/65 border border-[#EFA8E4]/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
                >
                    <div className="space-y-3 max-w-xl">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#97E5EF]/60 text-slate-800">
                            Let&apos;s Connect
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                            Tertarik berkolaborasi dalam riset atau proyek web?
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Jangan ragu untuk menghubungi saya melalui email atau terhubung di
                            LinkedIn, GitHub, dan Instagram untuk berdiskusi lebih lanjut.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <motion.a
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            href="mailto:najwasuparna595@gmail.com"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold shadow-sm transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            Kirim Email
                        </motion.a>

                        {/* Ikon GitHub SVG */}
                        <motion.a
                            whileHover={{ scale: 1.06, y: -2 }}
                            href="https://github.com/najwasuparna"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="w-11 h-11 rounded-full bg-white hover:bg-[#97E5EF]/50 border border-slate-200 flex items-center justify-center text-slate-800 transition-colors"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                        </motion.a>

                        {/* Ikon LinkedIn SVG */}
                        <motion.a
                            whileHover={{ scale: 1.06, y: -2 }}
                            href="https://www.linkedin.com/in/najwa-suparna-bb7032441/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="w-11 h-11 rounded-full bg-white hover:bg-[#97E5EF]/50 border border-slate-200 flex items-center justify-center text-slate-800 transition-colors"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </motion.a>

                        {/* Ikon Instagram SVG */}
                        <motion.a
                            whileHover={{ scale: 1.06, y: -2 }}
                            href="https://www.instagram.com/nazsprn"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="w-11 h-11 rounded-full bg-white hover:bg-[#97E5EF]/50 border border-slate-200 flex items-center justify-center text-slate-800 transition-colors"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </motion.a>
                    </div>
                </motion.div>

                {/* Baris Copyright Paling Bawah */}
                <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>
                        © {new Date().getFullYear()} Najwa Handaria Suparna. Built with
                        Next.js &amp; Tailwind CSS.
                    </p>

                    <a
                        href="#home"
                        className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#c45eb3] transition-colors"
                    >
                        Kembali ke atas
                        <ArrowUp className="w-3.5 h-3.5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
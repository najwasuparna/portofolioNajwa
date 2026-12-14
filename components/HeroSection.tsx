"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";

interface HeroProps {
    avatarUrl?: string;
    cvUrl?: string;
}

export default function HeroSection({
    avatarUrl = "/profile.jpg",
    cvUrl = "/CV_NajwaHandariaSuparna.pdf",
}: HeroProps) {
    return (
        <section
            id="home"
            className="relative w-full min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
        >
            {/* Cahaya ambient solid lembut */}
            <div className="absolute -top-28 -left-28 w-[450px] h-[450px] bg-[#F8E1F4] rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#97E5EF]/30 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
                {/* Sisi Kiri: Identitas & CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="md:col-span-7 space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#97E5EF]/35 text-slate-800 border border-[#97E5EF]">
                        <span className="w-2 h-2 rounded-full bg-[#3eb8c9] animate-pulse" />
                        Informatics Engineering • UDINUS
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                        Najwa Handaria{" "}
                        <span className="text-[#d675c8]">Suparna</span>
                    </h1>

                    <p className="text-lg md:text-xl font-semibold text-slate-700">
                        Data Science &amp; Web Development Enthusiast
                    </p>

                    <p className="text-slate-600 leading-relaxed max-w-xl text-base">
                        Mahasiswi Teknik Informatika yang fokus mengolah data riset menjadi
                        solusi cerdas berbasis AI serta merancang aplikasi web yang
                        fungsional, rapi, dan berdampak nyata.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <motion.a
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            href="#projects"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold shadow-sm transition-colors"
                        >
                            Jelajahi Proyek
                            <ArrowDownRight className="w-4 h-4" />
                        </motion.a>

                        <motion.a
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            href={cvUrl}
                            download="CV-Najwa-Handaria-Suparna.pdf"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#97E5EF]/40 hover:bg-[#97E5EF]/70 border border-[#97E5EF] text-slate-800 font-semibold transition-colors"
                        >
                            <Download className="w-4 h-4 text-slate-800" />
                            Download CV
                        </motion.a>
                    </div>
                </motion.div>

                {/* Sisi Kanan: Foto Profil Personal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                    className="md:col-span-5 flex justify-center md:justify-end"
                >
                    <motion.div
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden border-4 border-white bg-[#F8E1F4] shadow-xl shadow-slate-300/60 group"
                    >
                        <img
                            src={avatarUrl}
                            alt="Najwa Handaria Suparna"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EFA8E4]/50 shadow-sm transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                            <p className="text-xs font-bold text-slate-900">
                                Semarang, Jawa Tengah
                            </p>
                            <p className="text-[11px] text-slate-600 mt-0.5 font-medium">
                                Open for Research &amp; Web Projects
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
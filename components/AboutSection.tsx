"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code2, FlaskConical } from "lucide-react";

const pillars = [
    {
        icon: BrainCircuit,
        title: "Data Science & AI",
        description:
            "Eksplorasi machine learning, computer vision medis, dan analisis data untuk menghasilkan model prediktif yang akurat dan terukur.",
        iconBg: "bg-[#F8E1F4] border-[#EFA8E4] text-slate-800",
    },
    {
        icon: Code2,
        title: "Web Development",
        description:
            "Membangun aplikasi web full-stack modern yang responsif, cepat, dan mudah digunakan menggunakan Next.js, Laravel, dan database relasional.",
        iconBg: "bg-[#97E5EF]/35 border-[#97E5EF] text-slate-800",
    },
    {
        icon: FlaskConical,
        title: "Research & Lab Assistant",
        description:
            "Aktif mendampingi praktikum mahasiswa, riset akademik kampus, serta manajemen proyek kolaboratif dalam organisasi kemahasiswaan.",
        iconBg: "bg-[#F8E1F4] border-[#EFA8E4] text-slate-800",
    },
];

export default function AboutSection() {
    return (
        <section
            id="about"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl space-y-4 mb-14"
            >
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#F8E1F4] text-slate-800 border border-[#EFA8E4]/50">
                    About &amp; Focus Areas
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                    Menjembatani Analisis Data &amp; Rekayasa Perangkat Lunak
                </h2>
                <p className="text-slate-600 leading-relaxed">
                    Sebagai mahasiswi Teknik Informatika di Universitas Dian Nuswantoro
                    (UDINUS), saya terbiasa bekerja secara terstruktur—mulai dari
                    mengolah dataset riset hingga mengemasnya menjadi antarmuka web yang
                    intuitif bagi pengguna.
                </p>
            </motion.div>

            {/* Grid 3 Kolom Fokus Bidang */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pillars.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            whileHover={{ y: -8, transition: { duration: 0.25 } }}
                            className="group relative p-7 rounded-3xl bg-white border border-[#EFA8E4]/40 hover:border-[#EFA8E4] hover:bg-[#F8E1F4]/30 transition-all shadow-sm hover:shadow-md"
                        >
                            <div
                                className={`w-12 h-12 rounded-2xl ${item.iconBg} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                            >
                                <Icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
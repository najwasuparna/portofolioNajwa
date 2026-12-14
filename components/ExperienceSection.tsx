"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export interface ExperienceItem {
    id?: string;
    role: string;
    organization: string;
    period: string;
    description: string;
}

interface ExperienceSectionProps {
    experiences?: ExperienceItem[];
}

const defaultExperiences: ExperienceItem[] = [
    {
        id: "1",
        role: "Asisten Laboratorium & Praktikum",
        organization: "Universitas Dian Nuswantoro (UDINUS)",
        period: "2025 – Sekarang",
        description:
            "Membimbing mahasiswa dalam sesi praktikum pemrograman dan pengolahan data, membantu evaluasi tugas, serta memastikan kelancaran aktivitas laboratorium.",
    },
    {
        id: "2",
        role: "Tim Pengembang Website & IT",
        organization: "BEM-KM UDINUS",
        period: "2025 – 2026",
        description:
            "Merancang, mengembangkan, dan mengelola portal informasi resmi organisasi mahasiswa tingkat universitas.",
    },
    {
        id: "3",
        role: "Asisten Riset Mahasiswa",
        organization: "Kelompok Riset Computer Vision & AI",
        period: "2025 – Sekarang",
        description:
            "Berkolaborasi dalam penelitian deteksi citra medis menggunakan arsitektur Deep Learning (YOLOv8, MobileNetV2, ResNet50V2).",
    },
];

export default function ExperienceSection({
    experiences = defaultExperiences,
}: ExperienceSectionProps) {
    return (
        <section
            id="experience"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl space-y-3 mb-14"
            >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#F8E1F4] text-slate-800 border border-[#EFA8E4]/60">
                    <Briefcase className="w-3.5 h-3.5 text-[#d675c8]" />
                    Experience &amp; Organization
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                    Pengalaman &amp; Organisasi
                </h2>
                <p className="text-slate-600 leading-relaxed">
                    Perjalanan kontribusi dalam kegiatan akademik, asisten laboratorium,
                    riset kampus, serta organisasi kemahasiswaan.
                </p>
            </motion.div>

            <div className="space-y-5 max-w-4xl">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id || `${exp.role}-${index}`}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-[#EFA8E4] transition-all shadow-sm hover:shadow-md"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#97E5EF]/45 text-slate-800 border border-[#97E5EF]">
                                {exp.period}
                            </span>
                        </div>
                        <p className="text-sm font-semibold text-[#c45eb3] mb-3">
                            {exp.organization}
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            {exp.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
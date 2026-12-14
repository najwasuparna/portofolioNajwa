"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    tags: string[];
    highlight: string;
    link?: string | null;
}

interface ProjectsSectionProps {
    projects?: Project[];
}

const sampleProjects: Project[] = [
    {
        id: "1",
        title: "OpticDiagnostix",
        category: "Data Science & AI",
        description:
            "Sistem klasifikasi citra medis retina berbasis Deep Learning dengan komparasi arsitektur MobileNetV2, ResNet50V2, dan InceptionV3 yang terintegrasi ke antarmuka web.",
        tags: ["Python", "MobileNetV2", "Next.js", "Deep Learning"],
        highlight: "Computer Vision • Medical AI",
        link: "#",
    },
    {
        id: "2",
        title: "Deteksi Diabetic Foot Ulcer",
        category: "Data Science & AI",
        description:
            "Riset deteksi objek otomatis pada citra luka kaki diabetik menggunakan perbandingan model YOLOv8s dan SSD300-VGG16 untuk membantu skrining medis dini.",
        tags: ["Python", "YOLOv8s", "Computer Vision", "PyTorch"],
        highlight: "Object Detection Research",
        link: "#",
    },
    {
        id: "3",
        title: "Website Resmi BEM-KM UDINUS",
        category: "Web Development",
        description:
            "Portal informasi dan profil organisasi kemahasiswaan tingkat universitas yang responsif, terstruktur, dan memudahkan publikasi kegiatan kampus.",
        tags: ["Web Dev", "Frontend", "UI/UX", "Responsive"],
        highlight: "Campus Organization Portal",
        link: "#",
    },
    {
        id: "4",
        title: "Sistem Pelaporan Aktivitas Mahasiswa",
        category: "Web Development",
        description:
            "Aplikasi web untuk pencatatan, pemantauan, dan pelaporan progres aktivitas mahasiswa secara terpusat dengan manajemen basis data relasional.",
        tags: ["Laravel", "MySQL", "PHP", "Bootstrap"],
        highlight: "Full-Stack Information System",
        link: "#",
    },
];

const categories = ["All", "Data Science & AI", "Web Development"] as const;

export default function ProjectsSection({
    projects = sampleProjects,
}: ProjectsSectionProps) {
    const [activeCategory, setActiveCategory] =
        useState<(typeof categories)[number]>("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    return (
        <section
            id="projects"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            {/* Header & Filter Kategori */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            >
                <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#97E5EF]/50 text-slate-800 border border-[#97E5EF]">
                        Featured Projects
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Karya Riset &amp; Pengembangan Web
                    </h2>
                </div>

                {/* Tombol Filter */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${activeCategory === cat
                                ? "bg-[#EFA8E4] text-slate-900 shadow-sm"
                                : "bg-white text-slate-600 border border-slate-200 hover:border-[#EFA8E4] hover:text-slate-900"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Grid Kartu Proyek */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                        <motion.article
                            layout
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.45 }}
                            whileHover={{ y: -8 }}
                            className="group relative flex flex-col justify-between p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-[#EFA8E4] transition-all shadow-sm hover:shadow-xl hover:shadow-[#EFA8E4]/15 overflow-hidden"
                        >
                            <div className="relative z-10">
                                <div className="flex items-center justify-between gap-4 mb-5">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#F8E1F4] text-slate-800 border border-[#EFA8E4]/60">
                                        <FolderGit2 className="w-3.5 h-3.5 text-[#d675c8]" />
                                        {project.highlight}
                                    </span>

                                    <a
                                        href={project.link || "#"}
                                        target={project.link && project.link !== "#" ? "_blank" : undefined}
                                        rel={project.link && project.link !== "#" ? "noopener noreferrer" : undefined}
                                        aria-label={`Lihat ${project.title}`}
                                        className="w-9 h-9 rounded-full bg-[#F7F7F7] border border-slate-200 flex items-center justify-center text-slate-700 group-hover:bg-[#EFA8E4] group-hover:text-slate-900 group-hover:border-[#EFA8E4] transition-colors duration-300"
                                    >
                                        <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </a>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-3">
                                    {project.title}
                                </h3>

                                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                    {project.description}
                                </p>
                            </div>

                            <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 rounded-lg text-xs font-medium bg-[#97E5EF]/35 text-slate-800 border border-[#97E5EF]/60"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}
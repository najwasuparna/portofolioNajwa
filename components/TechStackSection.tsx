"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

const techGroups = [
    {
        category: "Data Science & AI",
        description: "Library dan framework untuk pemrosesan data serta pemodelan machine learning.",
        skills: ["Python", "PyTorch", "TensorFlow", "YOLOv8", "Pandas", "Scikit-learn"],
        cardBorder: "hover:border-[#EFA8E4]",
        iconBg: "bg-[#F8E1F4] border-[#EFA8E4]",
        badgeBg: "bg-[#F8E1F4] border-[#EFA8E4]/70",
    },
    {
        category: "Web Development",
        description: "Teknologi frontend dan backend untuk membangun aplikasi web modern.",
        skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "PHP"],
        cardBorder: "hover:border-[#97E5EF]",
        iconBg: "bg-[#97E5EF]/45 border-[#97E5EF]",
        badgeBg: "bg-[#97E5EF]/40 border-[#97E5EF]",
    },
    {
        category: "Database & Tools",
        description: "Manajemen basis data relasional, version control, dan desain antarmuka.",
        skills: ["PostgreSQL", "Supabase", "MySQL", "Git & GitHub", "Figma", "VS Code"],
        cardBorder: "hover:border-[#EFA8E4]",
        iconBg: "bg-[#F8E1F4] border-[#EFA8E4]",
        badgeBg: "bg-[#F7F7F7] border-slate-300",
    },
];

export default function TechStackSection() {
    return (
        <section
            id="tech-stack"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl space-y-3 mb-14"
            >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#97E5EF]/50 text-slate-800 border border-[#97E5EF]">
                    <Cpu className="w-3.5 h-3.5" />
                    Tech Stack
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                    Teknologi &amp; Tools yang Dikuasai
                </h2>
                <p className="text-slate-600 leading-relaxed">
                    Perangkat lunak, bahasa pemrograman, dan ekosistem pengembangan yang
                    rutin digunakan dalam riset maupun pembuatan aplikasi.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {techGroups.map((group, index) => (
                    <motion.div
                        key={group.category}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -6 }}
                        className={`p-7 rounded-3xl bg-white border border-slate-200/90 ${group.cardBorder} transition-all shadow-sm flex flex-col justify-between`}
                    >
                        <div>
                            <div
                                className={`w-11 h-11 rounded-2xl ${group.iconBg} border flex items-center justify-center text-slate-900 mb-5`}
                            >
                                <Cpu className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">
                                {group.category}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                {group.description}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                            {group.skills.map((skill) => (
                                <motion.span
                                    key={skill}
                                    whileHover={{ scale: 1.06, y: -2 }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-800 border ${group.badgeBg} cursor-default`}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
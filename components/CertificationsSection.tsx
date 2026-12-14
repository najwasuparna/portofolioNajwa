"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Award,
    CheckCircle2,
    Eye,
    ExternalLink,
    FileText,
    X,
} from "lucide-react";

export interface CertificationItem {
    id: string;
    title: string;
    issuer: string;
    year: string;
    category?: string;
    issuedDate?: string;
    credentialId: string;
    imageUrl: string;
    fileType?: string;
    credentialUrl?: string;
}

const categories = [
    "All",
    "Course & Bootcamp",
    "Workshop & Seminar",
    "Organization & Committee",
] as const;

const sampleCertifications: CertificationItem[] = [
    {
        id: "1",
        title: "Building AI Powered Chatbots Without Programming",
        issuer: "IBM • Coursera",
        year: "2026",
        category: "Course & Bootcamp",
        issuedDate: "2026-11-05",
        credentialId: "BQXQWGACRQDS",
        imageUrl: "/profile.jpg",
        fileType: "image",
        credentialUrl: "https://coursera.org/verify/BQXQWGACRQDS",
    },
    {
        id: "2",
        title: "Generative AI Essentials: From Fundamentals to Real-World Applications",
        issuer: "IBM • Coursera",
        year: "2026",
        category: "Course & Bootcamp",
        issuedDate: "2026-11-04",
        credentialId: "IGRPHBH7YN1S",
        imageUrl: "/profile.jpg",
        fileType: "image",
        credentialUrl: "https://coursera.org/verify/IGRPHBH7YN1S",
    },
];

export default function CertificationsSection({
    items = sampleCertifications,
}: {
    items?: CertificationItem[];
}) {
    const [activeCategory, setActiveCategory] =
        useState<(typeof categories)[number]>("All");
    const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
        null
    );

    const isPdfFile = (cert: CertificationItem) => {
        if (cert.fileType === "pdf") return true;
        return cert.imageUrl?.toLowerCase().split("?")[0].endsWith(".pdf");
    };

    const filteredAndSortedItems = useMemo(() => {
        const filtered =
            activeCategory === "All"
                ? items
                : items.filter(
                    (c) => (c.category || "Course & Bootcamp") === activeCategory
                );

        return [...filtered].sort((a, b) => {
            if (a.issuedDate && b.issuedDate) {
                return b.issuedDate.localeCompare(a.issuedDate);
            }
            return (b.year || "").localeCompare(a.year || "");
        });
    }, [items, activeCategory]);

    return (
        <section
            id="certifications"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            {/* Header & Filter Kategori */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
            >
                <div className="max-w-2xl space-y-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#F8E1F4] text-slate-800 border border-[#EFA8E4]/60">
                        <Award className="w-3.5 h-3.5 text-[#d675c8]" />
                        Certifications
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Lisensi &amp; Sertifikasi
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                        Pencapaian kompetensi terverifikasi, pelatihan teknis, serta
                        kontribusi organisasi—diurutkan dari yang paling terbaru.
                    </p>
                </div>

                {/* Tombol Filter Kategori */}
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

            {/* Grid Kartu Sertifikat */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <AnimatePresence mode="popLayout">
                    {filteredAndSortedItems.map((cert, index) => {
                        const isPdf = isPdfFile(cert);
                        return (
                            <motion.div
                                layout
                                key={cert.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.92 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: index * 0.05 }}
                                whileHover={{ y: -6 }}
                                onClick={() => setSelectedCert(cert)}
                                className="group cursor-pointer rounded-3xl bg-white border border-slate-200/90 hover:border-[#EFA8E4] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#EFA8E4]/15 transition-all flex flex-col"
                            >
                                {/* Area Preview (Gambar atau Pratinjau Langsung Dokumen PDF) */}
                                <div className="relative h-56 w-full bg-[#F8E1F4]/60 overflow-hidden border-b border-slate-100 flex items-center justify-center">
                                    {isPdf ? (
                                        <div className="relative w-full h-full overflow-hidden bg-white">
                                            <iframe
                                                src={`${cert.imageUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                                title={cert.title}
                                                scrolling="no"
                                                className="w-full h-[140%] -mt-1 border-0 pointer-events-none select-none overflow-hidden"
                                            />
                                            {/* Lapisan pelindung agar klik kartu tetap membuka modal lightbox */}
                                            <div className="absolute inset-0 bg-transparent" />
                                        </div>
                                    ) : (
                                        <img
                                            src={cert.imageUrl}
                                            alt={cert.title}
                                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                        />
                                    )}
                                    
                                    {/* Overlay Hover */}
                                    <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-md">
                                            <Eye className="w-4 h-4 text-[#d675c8]" />
                                            {isPdf ? "Buka Dokumen PDF" : "Lihat Sertifikat"}
                                        </span>
                                    </div>

                                    {/* Badge Kategori & Tahun */}
                                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-slate-800 border border-slate-200/80 shadow-sm">
                                            {cert.category || "Course & Bootcamp"}
                                        </span>
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#97E5EF] text-slate-900 shadow-sm">
                                            {cert.year}
                                        </span>
                                    </div>
                                </div>

                                {/* Detail Sertifikat */}
                                <div className="p-6 flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-3.5">
                                        <div className="w-10 h-10 rounded-xl bg-[#F8E1F4] border border-[#EFA8E4] flex items-center justify-center shrink-0 mt-0.5">
                                            <Award className="w-5 h-5 text-[#d675c8]" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#c45eb3] transition-colors">
                                                {cert.title}
                                            </h3>
                                            <p className="text-sm font-medium text-slate-600 mt-1">
                                                {cert.issuer}
                                            </p>
                                            {cert.credentialId && (
                                                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mt-3">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3eb8c9]" />
                                                    {cert.credentialId}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            {/* Modal Lightbox (Mendukung Gambar & PDF Embed) */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCert(null)}
                        className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-white border-2 border-[#EFA8E4] shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedCert(null)}
                                aria-label="Tutup sertifikat"
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#EFA8E4] text-slate-900 flex items-center justify-center shadow-md transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="h-[68vh] bg-[#F8E1F4]/50 flex items-center justify-center">
                                {isPdfFile(selectedCert) ? (
                                    <iframe
                                        src={`${selectedCert.imageUrl}#toolbar=0`}
                                        title={selectedCert.title}
                                        className="w-full h-full border-0"
                                    />
                                ) : (
                                    <img
                                        src={selectedCert.imageUrl}
                                        alt={selectedCert.title}
                                        className="w-full h-full object-contain max-h-[68vh]"
                                    />
                                )}
                            </div>

                            <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8E1F4] text-slate-800">
                                            {selectedCert.category || "Course & Bootcamp"}
                                        </span>
                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#97E5EF]/50 text-slate-800">
                                            {selectedCert.year}
                                        </span>
                                        <span className="text-xs font-semibold text-slate-500">
                                            {selectedCert.issuer}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">
                                        {selectedCert.title}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-2.5 shrink-0">
                                    {isPdfFile(selectedCert) && (
                                        <a
                                            href={selectedCert.imageUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#97E5EF]/60 hover:bg-[#97E5EF] text-slate-900 text-xs font-semibold transition-colors"
                                        >
                                            Buka Tab Penuh
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    )}

                                    {selectedCert.credentialUrl &&
                                        selectedCert.credentialUrl !== "#" && (
                                            <a
                                                href={selectedCert.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 text-xs font-semibold transition-colors"
                                            >
                                                Verifikasi Kredensial
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
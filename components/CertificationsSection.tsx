"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Award,
    CheckCircle2,
    Eye,
    ExternalLink,
    Search,
    Sparkles,
    ChevronDown,
    ChevronUp,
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
    isFeatured?: boolean;
}

const categories = [
    "All",
    "Course & Bootcamp",
    "Workshop & Seminar",
    "Organization & Committee",
] as const;

// OPSIONAL: Tulis sebagian/seluruh judul sertifikat yang ingin diprioritaskan di baris Unggulan (maksimal 3).
// Jika dikosongkan atau tidak ada yang cocok, otomatis menampilkan 3 sertifikat terbaru.
const FEATURED_CERT_TITLES: string[] = [
    // Contoh:
    // "Prompt Engineering for Generative AI",
    // "Generative AI Essentials",
];

const INITIAL_ARCHIVE_LIMIT = 6;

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
    const [searchQuery, setSearchQuery] = useState("");
    const [showAll, setShowAll] = useState(false);
    const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
        null
    );

    const isPdfFile = (cert: CertificationItem) => {
        if (cert.fileType === "pdf") return true;
        return cert.imageUrl?.toLowerCase().split("?")[0].endsWith(".pdf");
    };

    // Urutkan semua sertifikat dari yang terbaru
    const sortedItems = useMemo(() => {
        return [...items].sort((a, b) => {
            if (a.issuedDate && b.issuedDate) {
                return b.issuedDate.localeCompare(a.issuedDate);
            }
            return (b.year || "").localeCompare(a.year || "");
        });
    }, [items]);

    // Pilih maksimal 3 sertifikat unggulan
    const featuredItems = useMemo(() => {
        const explicitlyFeatured = sortedItems.filter((cert) => {
            if (cert.isFeatured) return true;
            if (FEATURED_CERT_TITLES.length === 0) return false;
            return FEATURED_CERT_TITLES.some((keyword) =>
                cert.title.toLowerCase().includes(keyword.toLowerCase())
            );
        });

        if (explicitlyFeatured.length > 0) {
            return explicitlyFeatured.slice(0, 3);
        }

        // Fallback: ambil 3 sertifikat terbaru jika belum ada yang ditandai manual
        return sortedItems.slice(0, 3);
    }, [sortedItems]);

    const featuredIds = useMemo(
        () => new Set(featuredItems.map((c) => c.id)),
        [featuredItems]
    );

    const isDefaultView =
        activeCategory === "All" && searchQuery.trim() === "";

    // Daftar sertifikat untuk grid utama (hindari duplikasi dengan kartu Unggulan saat tampilan default)
    const archiveItems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return sortedItems.filter((cert) => {
            if (isDefaultView && featuredIds.has(cert.id)) {
                return false;
            }

            const matchesCategory =
                activeCategory === "All" ||
                (cert.category || "Course & Bootcamp") === activeCategory;

            const matchesQuery =
                query === "" ||
                cert.title.toLowerCase().includes(query) ||
                cert.issuer.toLowerCase().includes(query) ||
                (cert.credentialId &&
                    cert.credentialId.toLowerCase().includes(query));

            return matchesCategory && matchesQuery;
        });
    }, [sortedItems, isDefaultView, featuredIds, activeCategory, searchQuery]);

    const visibleArchiveItems =
        showAll || !isDefaultView
            ? archiveItems
            : archiveItems.slice(0, INITIAL_ARCHIVE_LIMIT);

    const hasMoreArchive =
        isDefaultView && archiveItems.length > INITIAL_ARCHIVE_LIMIT;

    const handleCategoryChange = (cat: (typeof categories)[number]) => {
        setActiveCategory(cat);
        setShowAll(false);
    };

    const renderCertCard = (
        cert: CertificationItem,
        index: number,
        isFeaturedCard = false
    ) => {
        const isPdf = isPdfFile(cert);

        return (
            <motion.div
                layout
                key={`${isFeaturedCard ? "feat" : "arch"}-${cert.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedCert(cert)}
                className={`group cursor-pointer rounded-3xl overflow-hidden transition-all flex flex-col ${isFeaturedCard
                        ? "bg-gradient-to-b from-white via-white to-[#F8E1F4]/35 border-2 border-[#EFA8E4]/85 shadow-[0_12px_32px_rgba(239,168,228,0.18)] hover:shadow-[0_18px_40px_rgba(239,168,228,0.28)]"
                        : "bg-white/95 backdrop-blur-sm border border-slate-200/90 hover:border-[#EFA8E4] shadow-xs hover:shadow-lg hover:shadow-[#EFA8E4]/15"
                    }`}
            >
                {/* Area Preview (Gambar atau Pratinjau Langsung Dokumen PDF) */}
                <div
                    className={`relative w-full bg-[#F8E1F4]/60 overflow-hidden border-b border-slate-100 flex items-center justify-center ${isFeaturedCard ? "h-48" : "h-40"
                        }`}
                >
                    {isPdf ? (
                        <div className="relative w-full h-full overflow-hidden bg-white">
                            <iframe
                                src={`${cert.imageUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                title={cert.title}
                                loading="lazy"
                                scrolling="no"
                                className="w-full h-[145%] -mt-1 border-0 pointer-events-none select-none overflow-hidden"
                            />
                            <div className="absolute inset-0 bg-transparent" />
                        </div>
                    ) : (
                        <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                    )}

                    {/* Overlay Hover */}
                    <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-md">
                            <Eye className="w-3.5 h-3.5 text-[#d675c8]" />
                            {isPdf ? "Buka PDF" : "Lihat Detail"}
                        </span>
                    </div>

                    {/* Badge Kategori / Unggulan & Tahun */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none">
                        {isFeaturedCard ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#EFA8E4] text-slate-950 shadow-xs">
                                <Sparkles className="w-3 h-3" />
                                Unggulan
                            </span>
                        ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 text-slate-800 border border-slate-200/80 shadow-xs truncate max-w-[165px]">
                                {cert.category || "Course & Bootcamp"}
                            </span>
                        )}

                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#97E5EF] text-slate-900 shadow-xs shrink-0">
                            {cert.year}
                        </span>
                    </div>
                </div>

                {/* Detail Sertifikat */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="flex items-start gap-3">
                        <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${isFeaturedCard
                                    ? "bg-[#EFA8E4]/35 border border-[#EFA8E4]"
                                    : "bg-[#F8E1F4] border border-[#EFA8E4]/70"
                                }`}
                        >
                            <Award className="w-4 h-4 text-[#d675c8]" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-[15px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#c45eb3] transition-colors">
                                {cert.title}
                            </h3>
                            <p className="text-xs font-medium text-slate-500 mt-1 truncate">
                                {cert.issuer}
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
                        {cert.credentialId ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-slate-600 truncate">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#3eb8c9] shrink-0" />
                                <span className="truncate">{cert.credentialId}</span>
                            </span>
                        ) : (
                            <span className="text-slate-400 font-medium">
                                Terverifikasi
                            </span>
                        )}

                        <span className="text-[#c45eb3] font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                            Pratinjau →
                        </span>
                    </div>
                </div>
            </motion.div>
        );
    };

    return (
        <section
            id="certifications"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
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

                {/* Badge Total Sertifikat */}
                <div className="self-start md:self-end px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#EFA8E4]/60 text-xs font-semibold text-slate-700 shadow-xs">
                    Total{" "}
                    <span className="text-[#c45eb3] font-bold">
                        {items.length}
                    </span>{" "}
                    Sertifikat Terverifikasi
                </div>
            </motion.div>

            {/* Bar Filter Kategori & Pencarian Cepat */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => handleCategoryChange(cat)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${activeCategory === cat
                                    ? "bg-[#EFA8E4] text-slate-900 shadow-xs"
                                    : "bg-white/90 text-slate-600 border border-slate-200 hover:border-[#EFA8E4] hover:text-slate-900"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Kolom Pencarian */}
                <div className="relative w-full lg:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari judul atau penerbit..."
                        className="w-full pl-9 pr-8 py-2 rounded-full text-xs bg-white/90 backdrop-blur-sm border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#EFA8E4] focus:ring-2 focus:ring-[#EFA8E4]/25 transition-all"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            aria-label="Hapus pencarian"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Bagian 1: Sertifikat Unggulan (Tampil saat filter All & tidak sedang mencari) */}
            {isDefaultView && featuredItems.length > 0 && (
                <div className="mb-14">
                    <div className="flex items-center gap-2.5 mb-5">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F8E1F4] border border-[#EFA8E4]">
                            <Sparkles className="w-3.5 h-3.5 text-[#d675c8]" />
                        </span>
                        <h3 className="text-base font-bold text-slate-900">
                            Sertifikat Unggulan
                        </h3>
                        <span className="text-xs font-medium text-slate-500">
                            • Pencapaian Utama
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {featuredItems.map((cert, idx) =>
                            renderCertCard(cert, idx, true)
                        )}
                    </div>
                </div>
            )}

            {/* Bagian 2: Arsip Semua Sertifikat (Compact 3-Column Grid) */}
            {archiveItems.length > 0 ? (
                <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                        <h3 className="text-base font-bold text-slate-900">
                            {isDefaultView
                                ? "Koleksi Lisensi & Pelatihan Lainnya"
                                : `Hasil Filter (${archiveItems.length})`}
                        </h3>
                        {isDefaultView && (
                            <span className="text-xs text-slate-500">
                                Menampilkan {visibleArchiveItems.length} dari{" "}
                                {archiveItems.length} sertifikat
                            </span>
                        )}
                    </div>

                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                    >
                        <AnimatePresence mode="popLayout">
                            {visibleArchiveItems.map((cert, idx) =>
                                renderCertCard(cert, idx, false)
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Tombol Lihat Semua / Tampilkan Lebih Ringkas */}
                    {hasMoreArchive && (
                        <div className="mt-10 flex justify-center">
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                type="button"
                                onClick={() => setShowAll((prev) => !prev)}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-white/95 hover:bg-[#F8E1F4]/60 text-slate-900 border border-[#EFA8E4] shadow-sm transition-all cursor-pointer"
                            >
                                {showAll ? (
                                    <>
                                        Tampilkan Lebih Ringkas
                                        <ChevronUp className="w-4 h-4 text-[#d675c8]" />
                                    </>
                                ) : (
                                    <>
                                        Lihat Semua Sertifikat (+
                                        {archiveItems.length -
                                            INITIAL_ARCHIVE_LIMIT}{" "}
                                        lainnya)
                                        <ChevronDown className="w-4 h-4 text-[#d675c8]" />
                                    </>
                                )}
                            </motion.button>
                        </div>
                    )}
                </div>
            ) : (
                !isDefaultView && (
                    <div className="rounded-3xl bg-white/80 border border-slate-200 p-10 text-center">
                        <p className="text-sm font-semibold text-slate-700">
                            Tidak ada sertifikat yang cocok dengan filter atau kata
                            kunci pencarian.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveCategory("All");
                                setSearchQuery("");
                            }}
                            className="mt-3 px-4 py-2 rounded-full text-xs font-semibold bg-[#EFA8E4] text-slate-900 hover:bg-[#e592d8] transition-colors cursor-pointer"
                        >
                            Reset Filter
                        </button>
                    </div>
                )
            )}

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
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#EFA8E4] text-slate-900 flex items-center justify-center shadow-md transition-colors cursor-pointer"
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
                                            {selectedCert.category ||
                                                "Course & Bootcamp"}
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
                                                href={
                                                    selectedCert.credentialUrl
                                                }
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
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Camera,
    Calendar,
    X,
    ChevronLeft,
    ChevronRight,
    Maximize2,
} from "lucide-react";

interface GalleryItem {
    id: string;
    title: string;
    caption: string;
    event_date: string;
    image_url: string;
}

const sampleGalleries: GalleryItem[] = [
    {
        id: "1",
        title: "Asisten Praktikum Lab Informatika",
        caption:
            "Mendampingi sesi praktikum mahasiswa di laboratorium komputer UDINUS.",
        event_date: "Oktober 2026",
        image_url: "/profile.jpg",
    },
    {
        id: "2",
        title: "Pengembangan Website BEM-KM",
        caption:
            "Koordinasi tim teknis untuk peluncuran portal informasi kemahasiswaan.",
        event_date: "Agustus 2026",
        image_url: "/profile.jpg",
    },
    {
        id: "3",
        title: "Diskusi Riset Computer Vision",
        caption:
            "Evaluasi akurasi model deteksi citra medis bersama tim peneliti kampus.",
        event_date: "Juni 2026",
        image_url: "/profile.jpg",
    },
];

export default function GallerySection({
    items = sampleGalleries,
}: {
    items?: GalleryItem[];
}) {
    const safeItems = items && items.length > 0 ? items : sampleGalleries;
    const total = safeItems.length;

    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkViewport = () => setIsMobile(window.innerWidth < 640);
        checkViewport();
        window.addEventListener("resize", checkViewport);
        return () => window.removeEventListener("resize", checkViewport);
    }, []);

    useEffect(() => {
        if (activeIndex >= total) {
            setActiveIndex(0);
        }
    }, [activeIndex, total]);

    const handlePrev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    // Dukungan tombol panah keyboard saat modal tidak terbuka
    useEffect(() => {
        if (selectedPhoto || total <= 1) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedPhoto, total, handlePrev, handleNext]);

    // Susun slot kartu yang tampil agar tetap simetris untuk 1, 2, 3, maupun 5+ foto
    const getVisibleSlots = () => {
        if (total === 1) {
            return [{ item: safeItems[0], index: 0, offset: 0 }];
        }

        if (total === 2) {
            if (activeIndex === 0) {
                return [
                    { item: safeItems[0], index: 0, offset: 0 },
                    { item: safeItems[1], index: 1, offset: 1 },
                ];
            }
            return [
                { item: safeItems[0], index: 0, offset: -1 },
                { item: safeItems[1], index: 1, offset: 0 },
            ];
        }

        const offsets = total >= 5 ? [-2, -1, 0, 1, 2] : [-1, 0, 1];
        return offsets.map((offset) => {
            const index = (activeIndex + offset + total) % total;
            return {
                item: safeItems[index],
                index,
                offset,
            };
        });
    };

    const visibleSlots = getVisibleSlots();
    const xStep = isMobile ? 260 : 355;

    return (
        <section
            id="gallery"
            className="relative py-24 border-t border-slate-200/80 overflow-x-clip"
        >
            {/* Header Section */}
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
                >
                    <div className="max-w-3xl space-y-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#97E5EF]/50 text-slate-800 border border-[#97E5EF]">
                            <Camera className="w-3.5 h-3.5" />
                            Activity Gallery
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                            Dokumentasi &amp; Kegiatan Kampus
                        </h2>
                        <p className="text-slate-600 leading-relaxed">
                            Momen di balik layar saat menjadi asisten laboratorium,
                            berorganisasi, serta mengerjakan proyek kolaboratif.
                        </p>
                    </div>

                    {total > 1 && (
                        <div className="self-start md:self-end px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 text-xs font-semibold text-slate-600 shadow-xs">
                            <span className="text-[#c45eb3] font-bold">
                                {String(activeIndex + 1).padStart(2, "0")}
                            </span>{" "}
                            / {String(total).padStart(2, "0")} Dokumentasi
                        </div>
                    )}
                </motion.div>
            </div>

            {/* 3D Focus Carousel Stage */}
            <div
                className="relative w-full h-[465px] sm:h-[495px] flex items-center justify-center select-none"
                style={{ perspective: "1200px" }}
            >
                <AnimatePresence initial={false}>
                    {visibleSlots.map((slot) => {
                        const isCenter = slot.offset === 0;
                        const absOffset = Math.abs(slot.offset);

                        const targetScale =
                            absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.76;
                        const targetRotateY =
                            slot.offset === 0
                                ? 0
                                : slot.offset < 0
                                    ? absOffset === 1
                                        ? 14
                                        : 22
                                    : absOffset === 1
                                        ? -14
                                        : -22;
                        const targetOpacity =
                            absOffset === 0 ? 1 : absOffset === 1 ? 0.78 : 0.42;
                        const targetZIndex = 30 - absOffset * 10;

                        return (
                            <motion.div
                                key={slot.item.id}
                                initial={{
                                    opacity: 0,
                                    scale: 0.8,
                                    x: slot.offset * xStep,
                                }}
                                animate={{
                                    opacity: targetOpacity,
                                    scale: targetScale,
                                    x: slot.offset * xStep,
                                    rotateY: targetRotateY,
                                    zIndex: targetZIndex,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.75,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 26,
                                }}
                                drag={isCenter && total > 1 ? "x" : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.18}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x < -50) handleNext();
                                    else if (info.offset.x > 50) handlePrev();
                                }}
                                onClick={() => {
                                    if (isCenter) {
                                        setSelectedPhoto(slot.item);
                                    } else {
                                        setActiveIndex(slot.index);
                                    }
                                }}
                                style={{ transformStyle: "preserve-3d" }}
                                className={`absolute w-[290px] sm:w-[360px] md:w-[400px] rounded-[28px] overflow-hidden bg-white/95 backdrop-blur-md transition-colors duration-300 cursor-pointer ${isCenter
                                        ? "border-2 border-[#EFA8E4] shadow-[0_22px_50px_rgba(239,168,228,0.28)] ring-1 ring-[#EFA8E4]/30"
                                        : "border border-slate-200/90 shadow-md hover:border-[#EFA8E4]/70"
                                    } ${absOffset === 2 ? "hidden lg:block" : ""}`}
                            >
                                {/* Area Foto */}
                                <div className="group relative h-52 sm:h-60 w-full overflow-hidden bg-[#F8E1F4]">
                                    <img
                                        src={slot.item.image_url}
                                        alt={slot.item.title}
                                        draggable={false}
                                        className={`w-full h-full object-cover object-center transition-transform duration-500 ${isCenter ? "group-hover:scale-105" : ""
                                            }`}
                                    />

                                    {/* Badge Tanggal */}
                                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-md text-slate-800 border border-[#EFA8E4]/50 inline-flex items-center gap-1.5 shadow-xs">
                                        <Calendar className="w-3 h-3 text-[#d675c8]" />
                                        {slot.item.event_date}
                                    </div>

                                    {/* Petunjuk Perbesar Foto pada Kartu Aktif */}
                                    {isCenter && (
                                        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900/75 text-white backdrop-blur-md inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Maximize2 className="w-3 h-3" />
                                            Perbesar
                                        </div>
                                    )}
                                </div>

                                {/* Garis Pemisah & Area Deskripsi */}
                                <div className="p-6 text-center border-t border-slate-100 bg-white">
                                    {/* Aksen Garis Pastel di Atas Judul */}
                                    <div
                                        className={`w-9 h-1 rounded-full mx-auto mb-3.5 transition-colors ${isCenter ? "bg-[#EFA8E4]" : "bg-slate-300"
                                            }`}
                                    />

                                    <h3
                                        className={`text-lg font-bold transition-colors ${isCenter ? "text-slate-900" : "text-slate-700"
                                            }`}
                                    >
                                        {slot.item.title}
                                    </h3>

                                    <p
                                        className={`text-sm text-slate-600 mt-2 leading-relaxed ${isCenter ? "" : "line-clamp-2"
                                            }`}
                                    >
                                        {slot.item.caption}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Tombol Navigasi Bulat & Indikator Titik */}
            {total > 1 && (
                <div className="mt-6 flex items-center justify-center gap-5">
                    <motion.button
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={handlePrev}
                        aria-label="Foto sebelumnya"
                        className="w-11 h-11 rounded-full bg-slate-900 hover:bg-[#d675c8] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </motion.button>

                    <div className="flex items-center gap-2">
                        {safeItems.map((item, idx) => {
                            const active = idx === activeIndex;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    aria-label={`Pilih dokumentasi ${idx + 1}`}
                                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${active
                                            ? "w-7 bg-[#d675c8]"
                                            : "w-2 bg-slate-300 hover:bg-[#EFA8E4]"
                                        }`}
                                />
                            );
                        })}
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={handleNext}
                        aria-label="Foto berikutnya"
                        className="w-11 h-11 rounded-full bg-slate-900 hover:bg-[#d675c8] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>
                </div>
            )}

            {/* Modal Preview Foto Saat Kartu Aktif Diklik */}
            <AnimatePresence>
                {selectedPhoto && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPhoto(null)}
                        className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-white border-2 border-[#EFA8E4] shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedPhoto(null)}
                                aria-label="Tutup foto"
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-[#EFA8E4] text-slate-900 flex items-center justify-center shadow-md transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="max-h-[70vh] overflow-hidden bg-[#F8E1F4]">
                                <img
                                    src={selectedPhoto.image_url}
                                    alt={selectedPhoto.title}
                                    className="w-full h-full object-contain max-h-[70vh]"
                                />
                            </div>

                            <div className="p-6 bg-white">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#97E5EF]/50 text-slate-800 mb-2">
                                    {selectedPhoto.event_date}
                                </span>
                                <h3 className="text-xl font-bold text-slate-900">
                                    {selectedPhoto.title}
                                </h3>
                                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                                    {selectedPhoto.caption}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
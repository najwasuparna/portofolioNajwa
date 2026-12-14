"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Calendar, X } from "lucide-react";

interface GalleryItem {
    id: string;
    title: string;
    caption: string;
    event_date: string;
    image_url: string;
}

// Data contoh sementara (menggunakan /profile.jpg dulu agar tidak pecah sebelum foto asli diunggah)
const sampleGalleries: GalleryItem[] = [
    {
        id: "1",
        title: "Asisten Praktikum Lab Informatika",
        caption: "Mendampingi sesi praktikum mahasiswa di laboratorium komputer UDINUS.",
        event_date: "Oktober 2026",
        image_url: "/profile.jpg",
    },
    {
        id: "2",
        title: "Pengembangan Website BEM-KM",
        caption: "Koordinasi tim teknis untuk peluncuran portal informasi kemahasiswaan.",
        event_date: "Agustus 2026",
        image_url: "/profile.jpg",
    },
    {
        id: "3",
        title: "Diskusi Riset Computer Vision",
        caption: "Evaluasi akurasi model deteksi citra medis bersama tim peneliti kampus.",
        event_date: "Juni 2026",
        image_url: "/profile.jpg",
    },
];

export default function GallerySection({
    items = sampleGalleries,
}: {
    items?: GalleryItem[];
}) {
    const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

    return (
        <section
            id="gallery"
            className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200/80"
        >
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl space-y-3 mb-14"
            >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#97E5EF]/50 text-slate-800 border border-[#97E5EF]">
                    <Camera className="w-3.5 h-3.5" />
                    Activity Gallery
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                    Dokumentasi &amp; Kegiatan Kampus
                </h2>
                <p className="text-slate-600 leading-relaxed">
                    Momen di balik layar saat menjadi asisten laboratorium, berorganisasi,
                    serta mengerjakan proyek kolaboratif.
                </p>
            </motion.div>

            {/* Grid Galeri Foto */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {items.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -8 }}
                        onClick={() => setSelectedPhoto(item)}
                        className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200/90 hover:border-[#EFA8E4] shadow-sm hover:shadow-xl hover:shadow-[#EFA8E4]/20 transition-all"
                    >
                        <div className="relative h-64 w-full overflow-hidden bg-[#F8E1F4]">
                            <img
                                src={item.image_url}
                                alt={item.title}
                                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-slate-800 border border-[#EFA8E4]/50 inline-flex items-center gap-1.5 shadow-sm">
                                <Calendar className="w-3 h-3 text-[#d675c8]" />
                                {item.event_date}
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#c45eb3] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                {item.caption}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal Preview Foto Saat Diklik */}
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
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-[#EFA8E4] text-slate-900 flex items-center justify-center shadow-md transition-colors"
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
                                <p className="text-sm text-slate-600 mt-1">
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
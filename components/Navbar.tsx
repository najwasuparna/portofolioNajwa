"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#tech-stack" },
    { name: "Certifications", href: "#certifications" },
    { name: "Gallery", href: "#gallery" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const animationRef = useRef<number | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = [...navLinks.map((l) => l.href.replace("#", "")), "contact"];
            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 160 && rect.bottom >= 160) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSmoothScroll = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const targetElement = document.getElementById(targetId);

        if (!targetElement) return;

        // Batalkan animasi scroll sebelumnya jika user klik menu lain dengan cepat
        if (animationRef.current !== null) {
            cancelAnimationFrame(animationRef.current);
        }

        // Langsung pindahkan indikator aktif tanpa menunggu scroll selesai
        setActiveSection(targetId);

        const navbarOffset = 40;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const startPosition = window.scrollY;
        const distance = elementPosition - navbarOffset;
        const duration = 550;
        let startTime: number | null = null;

        // Ease-out quart: langsung bergerak cepat begitu diklik, lalu melambat halus di tujuan
        const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

        const animation = (currentTime: number) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            // behavior: "instant" mencegah bentrok dengan scroll-behavior: smooth di CSS
            window.scrollTo({
                top: startPosition + distance * easeOutQuart(progress),
                behavior: "instant",
            });

            if (timeElapsed < duration) {
                animationRef.current = requestAnimationFrame(animation);
            } else {
                animationRef.current = null;
            }
        };

        animationRef.current = requestAnimationFrame(animation);
    };

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none"
        >
            <div
                className={`pointer-events-auto max-w-6xl mx-auto rounded-full flex items-center justify-between transition-all duration-300 ${scrolled
                        ? "bg-white/75 backdrop-blur-2xl border border-[#EFA8E4]/50 shadow-[0_10px_35px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/5 py-2.5 px-6 sm:px-7"
                        : "bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/5 py-3 px-6 sm:px-7"
                    }`}
            >
                <a
                    href="#home"
                    onClick={(e) => handleSmoothScroll(e, "#home")}
                    className="text-lg font-bold tracking-tight text-slate-900 hover:text-slate-700 transition-colors"
                >
                    Najwa&apos;s <span className="text-[#d675c8]">Portfolio</span>
                </a>

                <nav className="hidden md:flex items-center gap-7">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href.replace("#", "");
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleSmoothScroll(e, link.href)}
                                className={`relative py-1 text-sm font-medium transition-colors ${isActive
                                        ? "text-slate-950 font-semibold"
                                        : "text-slate-600 hover:text-slate-950"
                                    }`}
                            >
                                {link.name}
                                {isActive && (
                                    <motion.span
                                        layoutId="activeNavIndicator"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        className="absolute left-0 right-0 -bottom-1 h-0.75 rounded-full bg-[#EFA8E4]"
                                    />
                                )}
                            </a>
                        );
                    })}
                </nav>

                <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    href="#contact"
                    onClick={(e) => handleSmoothScroll(e, "#contact")}
                    className="px-5 py-2 rounded-full text-sm font-semibold bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 shadow-sm transition-colors"
                >
                    Contact
                </motion.a>
            </div>
        </motion.header>
    );
}
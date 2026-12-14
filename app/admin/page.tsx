"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
    FolderGit2,
    Briefcase,
    Award,
    Camera,
    UserCircle,
    Plus,
    Pencil,
    Trash2,
    LogOut,
    ExternalLink,
    Upload,
    CheckCircle2,
    FileText,
    X,
    LayoutDashboard,
} from "lucide-react";

type TabType =
    | "certifications"
    | "projects"
    | "experiences"
    | "galleries"
    | "profile";

export default function AdminDashboardPage() {
    const router = useRouter();
    const [checkingAuth, setCheckingAuth] = useState(true);
    const [activeTab, setActiveTab] = useState<TabType>("certifications");
    const [statusMsg, setStatusMsg] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // State Data
    const [profile, setProfile] = useState<{
        id?: string;
        avatar_url: string;
        cv_url: string;
    }>({ avatar_url: "/profile.jpg", cv_url: "/cv-najwa.pdf" });
    const [projects, setProjects] = useState<any[]>([]);
    const [experiences, setExperiences] = useState<any[]>([]);
    const [certifications, setCertifications] = useState<any[]>([]);
    const [galleries, setGalleries] = useState<any[]>([]);

    // State Form & Edit ID
    const [editingId, setEditingId] = useState<string | null>(null);

    // Form Profile
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [cvFile, setCvFile] = useState<File | null>(null);

    // Form Project
    const [projForm, setProjForm] = useState({
        title: "",
        category: "Data Science & AI",
        highlight: "",
        description: "",
        tags: "",
        link: "",
    });

    // Form Experience
    const [expForm, setExpForm] = useState({
        role: "",
        organization: "",
        period: "",
        description: "",
    });

    // Form Certification
    const [certForm, setCertForm] = useState({
        title: "",
        issuer: "IBM • Coursera",
        category: "Course & Bootcamp",
        issued_date: new Date().toISOString().split("T")[0],
        credential_id: "",
        credential_url: "",
        image_url: "",
        file_type: "pdf",
    });
    const [certFile, setCertFile] = useState<File | null>(null);

    // Form Gallery
    const [galForm, setGalForm] = useState({
        title: "",
        event_date: "",
        caption: "",
        image_url: "",
    });
    const [galFile, setGalFile] = useState<File | null>(null);

    const showToast = (msg: string) => {
        setStatusMsg(msg);
        setTimeout(() => setStatusMsg(null), 4000);
    };

    const fetchAllData = useCallback(async () => {
        const [pRes, projRes, expRes, certRes, galRes] = await Promise.all([
            supabase.from("profile_settings").select("*").limit(1).maybeSingle(),
            supabase
                .from("projects")
                .select("*")
                .order("created_at", { ascending: false }),
            supabase
                .from("experiences")
                .select("*")
                .order("created_at", { ascending: false }),
            supabase
                .from("certifications")
                .select("*")
                .order("issued_date", { ascending: false })
                .order("created_at", { ascending: false }),
            supabase
                .from("galleries")
                .select("*")
                .order("created_at", { ascending: false }),
        ]);

        if (pRes.data) setProfile(pRes.data);
        if (projRes.data) setProjects(projRes.data);
        if (expRes.data) setExperiences(expRes.data);
        if (certRes.data) setCertifications(certRes.data);
        if (galRes.data) setGalleries(galRes.data);
    }, []);

    useEffect(() => {
        const checkSession = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) {
                router.replace("/admin/login");
            } else {
                setCheckingAuth(false);
                fetchAllData();
            }
        };
        checkSession();
    }, [router, fetchAllData]);

    // Helper Upload ke Supabase Storage
    const uploadToStorage = async (file: File, folder: string) => {
        const ext = file.name.split(".").pop();
        const fileName = `${folder}/${Date.now()}-${Math.random()
            .toString(36)
            .substring(2, 7)}.${ext}`;

        const { error } = await supabase.storage
            .from("portfolio-assets")
            .upload(fileName, file, { upsert: true });

        if (error) throw error;

        const { data } = supabase.storage
            .from("portfolio-assets")
            .getPublicUrl(fileName);

        return data.publicUrl;
    };

    const resetForms = () => {
        setEditingId(null);
        setProjForm({
            title: "",
            category: "Data Science & AI",
            highlight: "",
            description: "",
            tags: "",
            link: "",
        });
        setExpForm({ role: "", organization: "", period: "", description: "" });
        setCertForm({
            title: "",
            issuer: "IBM • Coursera",
            category: "Course & Bootcamp",
            issued_date: new Date().toISOString().split("T")[0],
            credential_id: "",
            credential_url: "",
            image_url: "",
            file_type: "pdf",
        });
        setCertFile(null);
        setGalForm({ title: "", event_date: "", caption: "", image_url: "" });
        setGalFile(null);
    };

    // --- HANDLERS CRUD (DENGAN VALIDASI ERROR DATABASE) ---

    const handleSaveProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            let avatarUrl = profile.avatar_url;
            let cvUrl = profile.cv_url;

            if (avatarFile) avatarUrl = await uploadToStorage(avatarFile, "profile");
            if (cvFile) cvUrl = await uploadToStorage(cvFile, "cv");

            if (profile.id) {
                const { error } = await supabase
                    .from("profile_settings")
                    .update({
                        avatar_url: avatarUrl,
                        cv_url: cvUrl,
                        updated_at: new Date().toISOString(),
                    })
                    .eq("id", profile.id);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from("profile_settings")
                    .insert([{ avatar_url: avatarUrl, cv_url: cvUrl }]);
                if (error) throw error;
            }

            setAvatarFile(null);
            setCvFile(null);
            await fetchAllData();
            showToast("Foto profil & CV berhasil diperbarui!");
        } catch (err: any) {
            alert("Gagal menyimpan profil: " + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleSaveProject = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const payload = {
                title: projForm.title,
                category: projForm.category,
                highlight: projForm.highlight,
                description: projForm.description,
                tags: projForm.tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                link: projForm.link || "#",
            };

            if (editingId) {
                const { error } = await supabase
                    .from("projects")
                    .update(payload)
                    .eq("id", editingId);
                if (error) throw error;
                showToast("Proyek berhasil diperbarui!");
            } else {
                const { error } = await supabase.from("projects").insert([payload]);
                if (error) throw error;
                showToast("Proyek baru berhasil ditambahkan!");
            }

            resetForms();
            await fetchAllData();
        } catch (err: any) {
            alert("Gagal menyimpan proyek: " + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleSaveExperience = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            if (editingId) {
                const { error } = await supabase
                    .from("experiences")
                    .update(expForm)
                    .eq("id", editingId);
                if (error) throw error;
                showToast("Pengalaman berhasil diperbarui!");
            } else {
                const { error } = await supabase.from("experiences").insert([expForm]);
                if (error) throw error;
                showToast("Pengalaman baru berhasil ditambahkan!");
            }

            resetForms();
            await fetchAllData();
        } catch (err: any) {
            alert("Gagal menyimpan pengalaman: " + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleSaveCertification = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            let fileUrl = certForm.image_url;
            let detectedType = certForm.file_type;

            if (certFile) {
                fileUrl = await uploadToStorage(certFile, "certifications");
                detectedType =
                    certFile.type === "application/pdf" ||
                        certFile.name.toLowerCase().endsWith(".pdf")
                        ? "pdf"
                        : "image";
            }

            if (!fileUrl) {
                alert(
                    "Silakan unggah file sertifikat (PDF atau Gambar) terlebih dahulu."
                );
                setSubmitting(false);
                return;
            }

            const yearString = certForm.issued_date
                ? new Date(certForm.issued_date).getFullYear().toString()
                : "2026";

            const payload = {
                title: certForm.title,
                issuer: certForm.issuer,
                category: certForm.category,
                issued_date: certForm.issued_date,
                issue_date: yearString,
                year: yearString,
                credential_id: certForm.credential_id,
                credential_url: certForm.credential_url || "#",
                image_url: fileUrl,
                file_type: detectedType,
            };

            if (editingId) {
                const { error } = await supabase
                    .from("certifications")
                    .update(payload)
                    .eq("id", editingId);
                if (error) throw error;
                showToast("Sertifikat berhasil diperbarui!");
            } else {
                const { error } = await supabase
                    .from("certifications")
                    .insert([payload]);
                if (error) throw error;
                showToast("Sertifikat baru berhasil ditambahkan!");
            }

            resetForms();
            await fetchAllData();
        } catch (err: any) {
            alert("Gagal menyimpan sertifikat: " + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleSaveGallery = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            let imageUrl = galForm.image_url;
            if (galFile) {
                imageUrl = await uploadToStorage(galFile, "galleries");
            }

            if (!imageUrl) {
                alert("Silakan unggah foto dokumentasi terlebih dahulu.");
                setSubmitting(false);
                return;
            }

            const payload = {
                title: galForm.title,
                event_date: galForm.event_date,
                caption: galForm.caption,
                image_url: imageUrl,
            };

            if (editingId) {
                const { error } = await supabase
                    .from("galleries")
                    .update(payload)
                    .eq("id", editingId);
                if (error) throw error;
                showToast("Dokumentasi galeri berhasil diperbarui!");
            } else {
                const { error } = await supabase.from("galleries").insert([payload]);
                if (error) throw error;
                showToast("Foto galeri baru berhasil ditambahkan!");
            }

            resetForms();
            await fetchAllData();
        } catch (err: any) {
            alert("Gagal menyimpan galeri: " + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (table: string, id: string) => {
        if (!confirm("Yakin ingin menghapus data ini secara permanen?")) return;
        const { error } = await supabase.from(table).delete().eq("id", id);
        if (error) {
            alert("Gagal menghapus: " + error.message);
        } else {
            showToast("Data berhasil dihapus.");
            await fetchAllData();
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.replace("/admin/login");
    };

    if (checkingAuth) {
        return (
            <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center text-sm font-medium text-slate-600">
                Memeriksa sesi admin...
            </div>
        );
    }

    const menuItems: {
        id: TabType;
        label: string;
        subtitle: string;
        count?: number;
        icon: any;
    }[] = [
            {
                id: "certifications",
                label: "Certifications",
                subtitle: "Lisensi & Kursus",
                count: certifications.length,
                icon: Award,
            },
            {
                id: "projects",
                label: "Projects",
                subtitle: "Karya & Sistem",
                count: projects.length,
                icon: FolderGit2,
            },
            {
                id: "experiences",
                label: "Experiences",
                subtitle: "Karier & Organisasi",
                count: experiences.length,
                icon: Briefcase,
            },
            {
                id: "galleries",
                label: "Gallery",
                subtitle: "Dokumentasi Foto",
                count: galleries.length,
                icon: Camera,
            },
            {
                id: "profile",
                label: "Profile & CV",
                subtitle: "Foto Utama & Berkas",
                icon: UserCircle,
            },
        ];

    const activeMeta = menuItems.find((m) => m.id === activeTab);

    return (
        <div className="min-h-screen bg-[#F7F7F7] text-slate-900 flex flex-col lg:flex-row">
            {/* ==================== SIDEBAR KIRI ==================== */}
            <aside className="w-full lg:w-72 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/90 flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen shrink-0">
                <div className="p-6">
                    {/* Brand Header */}
                    <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-2xl bg-[#97E5EF]/50 border border-[#97E5EF] flex items-center justify-center shrink-0">
                            <LayoutDashboard className="w-5 h-5 text-slate-800" />
                        </div>
                        <div>
                            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 block">
                                Portfolio CMS
                            </span>
                            <h1 className="text-base font-bold text-slate-900 leading-tight">
                                Najwa H. <span className="text-[#d675c8]">Suparna</span>
                            </h1>
                        </div>
                    </div>

                    {/* Navigasi Sidebar */}
                    <nav className="mt-6 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        resetForms();
                                    }}
                                    className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-left transition-all shrink-0 lg:shrink cursor-pointer ${isActive
                                            ? "bg-[#97E5EF]/45 text-slate-900 border border-[#97E5EF] shadow-xs"
                                            : "text-slate-600 hover:bg-[#F7F7F7] hover:text-slate-900 border border-transparent"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${isActive
                                                    ? "bg-white text-slate-900 shadow-2xs"
                                                    : "bg-[#F7F7F7] text-slate-500"
                                                }`}
                                        >
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold leading-tight">
                                                {item.label}
                                            </div>
                                            <div className="text-[11px] text-slate-500 hidden lg:block mt-0.5">
                                                {item.subtitle}
                                            </div>
                                        </div>
                                    </div>

                                    {typeof item.count === "number" && (
                                        <span
                                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${isActive
                                                    ? "bg-white text-slate-900"
                                                    : "bg-slate-100 text-slate-600"
                                                }`}
                                        >
                                            {item.count}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer Sidebar (Lihat Web & Keluar) */}
                <div className="p-6 pt-4 border-t border-slate-100 flex lg:flex-col gap-2.5">
                    <a
                        href="/"
                        target="_blank"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold bg-[#97E5EF]/35 hover:bg-[#97E5EF]/70 text-slate-900 border border-[#97E5EF]/80 transition-colors"
                    >
                        Lihat Website Publik
                        <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                        onClick={handleLogout}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold bg-[#F7F7F7] hover:bg-red-50 hover:text-red-600 text-slate-600 border border-slate-200/80 transition-colors cursor-pointer"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        Keluar Akun
                    </button>
                </div>
            </aside>

            {/* ==================== KONTEN UTAMA KANAN ==================== */}
            <main className="flex-1 min-w-0 p-6 lg:p-10">
                {/* Header Bagian Aktif */}
                <div className="max-w-5xl mx-auto mb-8 pb-5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold bg-[#97E5EF]/45 text-slate-800 mb-1.5">
                            Manajemen Konten
                        </span>
                        <h2 className="text-2xl font-bold text-slate-900">
                            {activeMeta?.label}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Kelola data {activeMeta?.label.toLowerCase()} — item terbaru akan
                            otomatis tampil di urutan paling awal pada portofolio.
                        </p>
                    </div>
                </div>

                {/* Toast Notification */}
                {statusMsg && (
                    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-slate-900 text-white text-xs font-semibold shadow-xl border border-[#97E5EF]">
                        <CheckCircle2 className="w-4 h-4 text-[#97E5EF]" />
                        {statusMsg}
                    </div>
                )}

                <div className="max-w-5xl mx-auto">
                    {/* ==================== TAB: CERTIFICATIONS ==================== */}
                    {activeTab === "certifications" && (
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">
                            <form
                                onSubmit={handleSaveCertification}
                                className="xl:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4 h-fit"
                            >
                                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                    <h3 className="text-base font-bold text-slate-900">
                                        {editingId ? "Edit Sertifikat" : "Tambah Sertifikat Baru"}
                                    </h3>
                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={resetForms}
                                            className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                                        >
                                            <X className="w-3.5 h-3.5" /> Batal
                                        </button>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Judul Sertifikat / Course
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={certForm.title}
                                        onChange={(e) =>
                                            setCertForm({ ...certForm, title: e.target.value })
                                        }
                                        placeholder="Contoh: Text Mining and Analytics"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white transition-colors"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Kategori
                                        </label>
                                        <select
                                            value={certForm.category}
                                            onChange={(e) =>
                                                setCertForm({ ...certForm, category: e.target.value })
                                            }
                                            className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                        >
                                            <option value="Course & Bootcamp">
                                                Course & Bootcamp
                                            </option>
                                            <option value="Workshop & Seminar">
                                                Workshop & Seminar
                                            </option>
                                            <option value="Organization & Committee">
                                                Organization & Committee
                                            </option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Tanggal Terbit
                                        </label>
                                        <input
                                            type="date"
                                            required
                                            value={certForm.issued_date}
                                            onChange={(e) =>
                                                setCertForm({
                                                    ...certForm,
                                                    issued_date: e.target.value,
                                                })
                                            }
                                            className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Penerbit (Issuer)
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={certForm.issuer}
                                        onChange={(e) =>
                                            setCertForm({ ...certForm, issuer: e.target.value })
                                        }
                                        placeholder="Contoh: University of Illinois • Coursera"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Credential ID (Opsional)
                                        </label>
                                        <input
                                            type="text"
                                            value={certForm.credential_id}
                                            onChange={(e) =>
                                                setCertForm({
                                                    ...certForm,
                                                    credential_id: e.target.value,
                                                })
                                            }
                                            placeholder="RJ29TEJUCODQ"
                                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Link Verifikasi (Opsional)
                                        </label>
                                        <input
                                            type="url"
                                            value={certForm.credential_url}
                                            onChange={(e) =>
                                                setCertForm({
                                                    ...certForm,
                                                    credential_url: e.target.value,
                                                })
                                            }
                                            placeholder="https://coursera.org/verify/..."
                                            className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        File Sertifikat (PDF atau Gambar JPG/PNG)
                                    </label>
                                    <label className="flex items-center justify-center gap-2 w-full p-3.5 rounded-2xl border-2 border-dashed border-[#97E5EF] bg-[#97E5EF]/15 hover:bg-[#97E5EF]/30 text-xs font-semibold text-slate-800 cursor-pointer transition-colors">
                                        <Upload className="w-4 h-4 text-slate-700" />
                                        {certFile
                                            ? certFile.name
                                            : editingId
                                                ? "Ganti File (Kosongkan jika tetap)"
                                                : "Pilih File PDF / Gambar"}
                                        <input
                                            type="file"
                                            accept=".pdf,image/*"
                                            onChange={(e) => setCertFile(e.target.files?.[0] || null)}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                                >
                                    <Plus className="w-4 h-4" />
                                    {submitting
                                        ? "Menyimpan..."
                                        : editingId
                                            ? "Simpan Perubahan"
                                            : "Simpan Sertifikat"}
                                </button>
                            </form>

                            {/* Daftar Sertifikat */}
                            <div className="xl:col-span-7 space-y-3">
                                {certifications.length === 0 ? (
                                    <div className="bg-white p-10 rounded-3xl border border-slate-200/90 text-center text-sm text-slate-500">
                                        Belum ada sertifikat di database. Tambahkan sertifikat
                                        pertamamu melalui form di samping!
                                    </div>
                                ) : (
                                    certifications.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-white p-4 rounded-3xl border border-slate-200/90 hover:border-[#97E5EF] flex items-center justify-between gap-4 shadow-2xs transition-colors"
                                        >
                                            <div className="flex items-center gap-4 min-w-0">
                                                <div className="w-12 h-12 rounded-2xl bg-[#97E5EF]/25 border border-[#97E5EF] flex items-center justify-center shrink-0 overflow-hidden">
                                                    {item.file_type === "pdf" ? (
                                                        <FileText className="w-6 h-6 text-slate-700" />
                                                    ) : (
                                                        <img
                                                            src={item.image_url}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#97E5EF]/45 text-slate-800">
                                                            {item.category || "Course & Bootcamp"}
                                                        </span>
                                                        <span className="text-[11px] text-slate-400">
                                                            {item.issued_date || item.issue_date}
                                                        </span>
                                                    </div>
                                                    <h4 className="text-sm font-bold text-slate-900 truncate">
                                                        {item.title}
                                                    </h4>
                                                    <p className="text-xs text-slate-500 truncate">
                                                        {item.issuer}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <button
                                                    onClick={() => {
                                                        setEditingId(item.id);
                                                        setCertForm({
                                                            title: item.title,
                                                            issuer: item.issuer || "",
                                                            category: item.category || "Course & Bootcamp",
                                                            issued_date:
                                                                item.issued_date ||
                                                                new Date().toISOString().split("T")[0],
                                                            credential_id: item.credential_id || "",
                                                            credential_url:
                                                                item.credential_url === "#"
                                                                    ? ""
                                                                    : item.credential_url || "",
                                                            image_url: item.image_url,
                                                            file_type: item.file_type || "image",
                                                        });
                                                    }}
                                                    className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-[#97E5EF]/60 text-slate-700 transition-colors cursor-pointer"
                                                    title="Edit"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDelete("certifications", item.id)
                                                    }
                                                    className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                                                    title="Hapus"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* ==================== TAB: PROJECTS ==================== */}
                    {activeTab === "projects" && (
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">
                            <form
                                onSubmit={handleSaveProject}
                                className="xl:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4 h-fit"
                            >
                                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                    <h3 className="text-base font-bold text-slate-900">
                                        {editingId ? "Edit Proyek" : "Tambah Proyek Baru"}
                                    </h3>
                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={resetForms}
                                            className="text-xs text-slate-500 flex items-center gap-1 cursor-pointer"
                                        >
                                            <X className="w-3.5 h-3.5" /> Batal
                                        </button>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Judul Proyek
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={projForm.title}
                                        onChange={(e) =>
                                            setProjForm({ ...projForm, title: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Kategori
                                        </label>
                                        <select
                                            value={projForm.category}
                                            onChange={(e) =>
                                                setProjForm({ ...projForm, category: e.target.value })
                                            }
                                            className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                        >
                                            <option value="Data Science & AI">
                                                Data Science & AI
                                            </option>
                                            <option value="Web Development">Web Development</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Badge Highlight
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={projForm.highlight}
                                            onChange={(e) =>
                                                setProjForm({ ...projForm, highlight: e.target.value })
                                            }
                                            placeholder="Medical AI • Vision"
                                            className="w-full px-3 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Deskripsi Proyek
                                    </label>
                                    <textarea
                                        rows={3}
                                        required
                                        value={projForm.description}
                                        onChange={(e) =>
                                            setProjForm({ ...projForm, description: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Tags (Pisahkan dengan koma)
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={projForm.tags}
                                        onChange={(e) =>
                                            setProjForm({ ...projForm, tags: e.target.value })
                                        }
                                        placeholder="Python, Next.js, Deep Learning"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Link GitHub / Demo (Opsional)
                                    </label>
                                    <input
                                        type="text"
                                        value={projForm.link}
                                        onChange={(e) =>
                                            setProjForm({ ...projForm, link: e.target.value })
                                        }
                                        placeholder="https://github.com/..."
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-xs focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <Plus className="w-4 h-4" />
                                    {submitting
                                        ? "Menyimpan..."
                                        : editingId
                                            ? "Simpan Perubahan"
                                            : "Simpan Proyek"}
                                </button>
                            </form>

                            <div className="xl:col-span-7 space-y-3">
                                {projects.length === 0 ? (
                                    <div className="bg-white p-10 rounded-3xl border border-slate-200/90 text-center text-sm text-slate-500">
                                        Belum ada proyek di database.
                                    </div>
                                ) : (
                                    projects.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-white p-4 rounded-3xl border border-slate-200/90 hover:border-[#97E5EF] flex items-center justify-between gap-4 shadow-2xs transition-colors"
                                        >
                                            <div className="min-w-0">
                                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#97E5EF]/45 text-slate-800">
                                                    {item.category}
                                                </span>
                                                <h4 className="text-sm font-bold text-slate-900 mt-1 truncate">
                                                    {item.title}
                                                </h4>
                                                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                                    {item.description}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <button
                                                    onClick={() => {
                                                        setEditingId(item.id);
                                                        setProjForm({
                                                            title: item.title,
                                                            category: item.category,
                                                            highlight: item.highlight,
                                                            description: item.description,
                                                            tags: Array.isArray(item.tags)
                                                                ? item.tags.join(", ")
                                                                : "",
                                                            link: item.link === "#" ? "" : item.link || "",
                                                        });
                                                    }}
                                                    className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-[#97E5EF]/60 text-slate-700 cursor-pointer"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete("projects", item.id)}
                                                    className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-red-100 text-red-600 cursor-pointer"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* ==================== TAB: EXPERIENCES ==================== */}
                    {activeTab === "experiences" && (
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">
                            <form
                                onSubmit={handleSaveExperience}
                                className="xl:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4 h-fit"
                            >
                                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                    <h3 className="text-base font-bold text-slate-900">
                                        {editingId ? "Edit Pengalaman" : "Tambah Pengalaman Baru"}
                                    </h3>
                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={resetForms}
                                            className="text-xs text-slate-500 flex items-center gap-1 cursor-pointer"
                                        >
                                            <X className="w-3.5 h-3.5" /> Batal
                                        </button>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Peran / Jabatan
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={expForm.role}
                                        onChange={(e) =>
                                            setExpForm({ ...expForm, role: e.target.value })
                                        }
                                        placeholder="Asisten Laboratorium & Praktikum"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Organisasi / Instansi
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={expForm.organization}
                                        onChange={(e) =>
                                            setExpForm({ ...expForm, organization: e.target.value })
                                        }
                                        placeholder="Universitas Dian Nuswantoro (UDINUS)"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Periode
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={expForm.period}
                                        onChange={(e) =>
                                            setExpForm({ ...expForm, period: e.target.value })
                                        }
                                        placeholder="2026 – Sekarang"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Deskripsi Aktivitas
                                    </label>
                                    <textarea
                                        rows={3}
                                        required
                                        value={expForm.description}
                                        onChange={(e) =>
                                            setExpForm({ ...expForm, description: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <Plus className="w-4 h-4" />
                                    {submitting
                                        ? "Menyimpan..."
                                        : editingId
                                            ? "Simpan Perubahan"
                                            : "Simpan Pengalaman"}
                                </button>
                            </form>

                            <div className="xl:col-span-7 space-y-3">
                                {experiences.length === 0 ? (
                                    <div className="bg-white p-10 rounded-3xl border border-slate-200/90 text-center text-sm text-slate-500">
                                        Belum ada pengalaman di database.
                                    </div>
                                ) : (
                                    experiences.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-white p-4 rounded-3xl border border-slate-200/90 hover:border-[#97E5EF] flex items-center justify-between gap-4 shadow-2xs transition-colors"
                                        >
                                            <div className="min-w-0">
                                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#97E5EF]/45 text-slate-800">
                                                    {item.period}
                                                </span>
                                                <h4 className="text-sm font-bold text-slate-900 mt-1 truncate">
                                                    {item.role}
                                                </h4>
                                                <p className="text-xs font-medium text-slate-600 truncate">
                                                    {item.organization}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <button
                                                    onClick={() => {
                                                        setEditingId(item.id);
                                                        setExpForm({
                                                            role: item.role,
                                                            organization: item.organization,
                                                            period: item.period,
                                                            description: item.description,
                                                        });
                                                    }}
                                                    className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-[#97E5EF]/60 text-slate-700 cursor-pointer"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete("experiences", item.id)}
                                                    className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-red-100 text-red-600 cursor-pointer"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* ==================== TAB: GALLERY ==================== */}
                    {activeTab === "galleries" && (
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">
                            <form
                                onSubmit={handleSaveGallery}
                                className="xl:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4 h-fit"
                            >
                                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                    <h3 className="text-base font-bold text-slate-900">
                                        {editingId ? "Edit Foto Galeri" : "Tambah Dokumentasi Baru"}
                                    </h3>
                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={resetForms}
                                            className="text-xs text-slate-500 flex items-center gap-1 cursor-pointer"
                                        >
                                            <X className="w-3.5 h-3.5" /> Batal
                                        </button>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Judul Kegiatan
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={galForm.title}
                                        onChange={(e) =>
                                            setGalForm({ ...galForm, title: e.target.value })
                                        }
                                        placeholder="Asisten Praktikum Lab Informatika"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Waktu Kegiatan
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={galForm.event_date}
                                        onChange={(e) =>
                                            setGalForm({ ...galForm, event_date: e.target.value })
                                        }
                                        placeholder="November 2026"
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Keterangan Singkat (Caption)
                                    </label>
                                    <textarea
                                        rows={2}
                                        required
                                        value={galForm.caption}
                                        onChange={(e) =>
                                            setGalForm({ ...galForm, caption: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm focus:outline-none focus:border-[#97E5EF] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Unggah Foto Kegiatan
                                    </label>
                                    <label className="flex items-center justify-center gap-2 w-full p-3.5 rounded-2xl border-2 border-dashed border-[#97E5EF] bg-[#97E5EF]/15 hover:bg-[#97E5EF]/30 text-xs font-semibold text-slate-800 cursor-pointer transition-colors">
                                        <Upload className="w-4 h-4 text-slate-700" />
                                        {galFile
                                            ? galFile.name
                                            : editingId
                                                ? "Ganti Foto (Opsional)"
                                                : "Pilih File Gambar"}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setGalFile(e.target.files?.[0] || null)}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <Plus className="w-4 h-4" />
                                    {submitting
                                        ? "Mengunggah..."
                                        : editingId
                                            ? "Simpan Perubahan"
                                            : "Simpan ke Galeri"}
                                </button>
                            </form>

                            <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {galleries.length === 0 ? (
                                    <div className="sm:col-span-2 bg-white p-10 rounded-3xl border border-slate-200/90 text-center text-sm text-slate-500">
                                        Belum ada foto galeri di database.
                                    </div>
                                ) : (
                                    galleries.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-white rounded-3xl border border-slate-200/90 hover:border-[#97E5EF] overflow-hidden shadow-2xs flex flex-col transition-colors"
                                        >
                                            <img
                                                src={item.image_url}
                                                alt={item.title}
                                                className="h-36 w-full object-cover bg-slate-100"
                                            />
                                            <div className="p-4 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#97E5EF]/45 text-slate-800 mb-1">
                                                        {item.event_date}
                                                    </span>
                                                    <h4 className="text-sm font-bold text-slate-900">
                                                        {item.title}
                                                    </h4>
                                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                                        {item.caption}
                                                    </p>
                                                </div>
                                                <div className="flex justify-end gap-1.5 mt-4 pt-3 border-t border-slate-100">
                                                    <button
                                                        onClick={() => {
                                                            setEditingId(item.id);
                                                            setGalForm({
                                                                title: item.title,
                                                                event_date: item.event_date,
                                                                caption: item.caption,
                                                                image_url: item.image_url,
                                                            });
                                                        }}
                                                        className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-[#97E5EF]/60 text-slate-700 cursor-pointer"
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete("galleries", item.id)}
                                                        className="p-2 rounded-xl bg-[#F7F7F7] hover:bg-red-100 text-red-600 cursor-pointer"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* ==================== TAB: PROFILE & CV ==================== */}
                    {activeTab === "profile" && (
                        <form
                            onSubmit={handleSaveProfile}
                            className="max-w-xl bg-white p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-6"
                        >
                            <div className="pb-3 border-b border-slate-100">
                                <h3 className="text-base font-bold text-slate-900">
                                    Pengaturan Foto Profil &amp; CV
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">
                                    File yang diunggah akan langsung menggantikan foto utama dan
                                    tautan Download CV di halaman beranda.
                                </p>
                            </div>

                            <div className="flex items-center gap-5">
                                <img
                                    src={profile.avatar_url || "/profile.jpg"}
                                    alt="Preview Avatar"
                                    className="w-20 h-20 rounded-2xl object-cover border-2 border-[#97E5EF] bg-slate-100"
                                />
                                <div className="flex-1">
                                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                        Ganti Foto Profil (JPG/PNG)
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                                        className="text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#97E5EF]/50 file:text-slate-900 hover:file:bg-[#97E5EF] cursor-pointer"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                    Ganti File CV Terbaru (PDF)
                                </label>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                                    className="text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#97E5EF]/50 file:text-slate-900 hover:file:bg-[#97E5EF] cursor-pointer"
                                />
                                {profile.cv_url && (
                                    <p className="text-[11px] text-slate-500 mt-2">
                                        CV aktif saat ini:{" "}
                                        <a
                                            href={profile.cv_url}
                                            target="_blank"
                                            className="text-slate-900 underline font-semibold"
                                        >
                                            Lihat File CV
                                        </a>
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="px-6 py-3 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] text-slate-900 font-semibold text-xs shadow-xs transition-colors cursor-pointer"
                            >
                                {submitting ? "Mengunggah..." : "Simpan Profil & CV"}
                            </button>
                        </form>
                    )}
                </div>
            </main>
        </div>
    );
}
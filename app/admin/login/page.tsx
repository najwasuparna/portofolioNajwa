"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Lock, Mail, ArrowRight, Sparkles } from "lucide-react";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setErrorMsg("Email atau password salah. Silakan periksa kembali.");
            setLoading(false);
        } else {
            router.push("/admin");
            router.refresh();
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center px-6">
            <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-[#EFA8E4]/15 p-8 md:p-10">
                <div className="text-center mb-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#F8E1F4] text-slate-800 border border-[#EFA8E4]/60 mb-3">
                        <Sparkles className="w-3.5 h-3.5 text-[#d675c8]" />
                        Portfolio CMS
                    </span>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Admin <span className="text-[#d675c8]">Dashboard</span>
                    </h1>
                    <p className="text-sm text-slate-500 mt-1.5">
                        Masuk untuk mengelola proyek, pengalaman, sertifikat, dan galeri.
                    </p>
                </div>

                {errorMsg && (
                    <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Email Admin
                        </label>
                        <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@email.com"
                                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#EFA8E4] focus:bg-white transition-colors"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F7F7F7] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#EFA8E4] focus:bg-white transition-colors"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-2 py-3 px-5 rounded-full bg-[#EFA8E4] hover:bg-[#e592d8] disabled:opacity-60 text-slate-900 font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                    >
                        {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
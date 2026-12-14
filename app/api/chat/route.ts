import { NextRequest, NextResponse } from "next/server";

interface ChatHistoryItem {
    sender: "user" | "bot";
    text: string;
}

interface PortfolioContextData {
    projects?: Array<{ title?: string; description?: string; tech_stack?: string[] | string }>;
    experiences?: Array<{ role?: string; company?: string; period?: string; description?: string }>;
    certifications?: Array<{ title?: string; issuer?: string; year?: string; category?: string }>;
    skills?: Array<{ name?: string; category?: string }>;
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const message: string = body.message || "";
        const history: ChatHistoryItem[] = Array.isArray(body.history) ? body.history : [];
        const portfolioContext: PortfolioContextData = body.portfolioContext || {};

        if (!message.trim()) {
            return NextResponse.json({ error: "Pesan tidak boleh kosong." }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

        const projectsSummary =
            portfolioContext.projects && portfolioContext.projects.length > 0
                ? portfolioContext.projects
                    .map(
                        (p) =>
                            `- ${p.title || "Proyek"}: ${p.description || ""} (Tech: ${Array.isArray(p.tech_stack) ? p.tech_stack.join(", ") : p.tech_stack || "-"
                            })`
                    )
                    .join("\n")
                : `- OpticDiagnostix: Klasifikasi citra medis retina berbasis Deep Learning (MobileNetV2, ResNet50V2, InceptionV3).\n- Deteksi Diabetic Foot Ulcer: Deteksi otomatis luka kaki diabetik dengan YOLOv8s dan SSD300-VGG16.\n- Website Resmi BEM-KM UDINUS.`;

        const experiencesSummary =
            portfolioContext.experiences && portfolioContext.experiences.length > 0
                ? portfolioContext.experiences
                    .map(
                        (e) =>
                            `- ${e.role || "Peran"} di ${e.company || "Organisasi"} (${e.period || ""}): ${e.description || ""
                            }`
                    )
                    .join("\n")
                : `- Asisten Praktikum Laboratorium Informatika UDINUS.\n- Pengurus Organisasi Kemahasiswaan (BEM-KM & HMTI UDINUS).\n- Peneliti/Pengembang proyek Computer Vision & AI Medis.`;

        const certificationsSummary =
            portfolioContext.certifications && portfolioContext.certifications.length > 0
                ? `Total ${portfolioContext.certifications.length} sertifikat terverifikasi. Beberapa di antaranya:\n` +
                portfolioContext.certifications
                    .slice(0, 12)
                    .map((c) => `- ${c.title} (${c.issuer || ""}, ${c.year || ""})`)
                    .join("\n")
                : `- Memiliki 20+ sertifikasi terverifikasi dari IBM • Coursera (Building AI Powered Chatbots, Generative AI Essentials, Prompt Engineering), bootcamp, workshop, dan kepanitiaan.`;

        const systemPrompt = `Kamu adalah "Miko", asisten virtual berbentuk kucing putih lucu dengan pita pink dan headset biru muda di website portofolio milik Najwa Handaria Suparna.

IDENTITAS & DATA PORTOFOLIO NAJWA HANDARIA SUPARNA:
- Nama Lengkap: Najwa Handaria Suparna
- Domisili & Kampus: Semarang, Jawa Tengah — Mahasiswi Teknik Informatika, Universitas Dian Nuswantoro (UDINUS).
- Fokus Utama: Data Science, Machine Learning / Computer Vision, dan Web Development.
- Ketersediaan: Terbuka untuk peluang riset, magang (internship), maupun proyek kolaboratif di bidang AI, Data Science, dan Web Development.
- Cara Kontak & CV: Pengunjung dapat mengunduh CV melalui tombol "Download CV" di bagian Hero/atas halaman, atau mengirim pesan lewat bagian Contact di bagian bawah website.

DAFTAR PROYEK NAJWA:
${projectsSummary}

PENGALAMAN & ORGANISASI NAJWA:
${experiencesSummary}

LISENSI & SERTIFIKASI NAJWA:
${certificationsSummary}

ATURAN MENJAWAB:
1. Gunakan bahasa Indonesia yang ramah, sopan, hangat, dan profesional (boleh menyesuaikan jika pengunjung bertanya dalam bahasa Inggris).
2. Prioritaskan menjawab pertanyaan seputar Najwa dan isi portofolionya secara akurat berdasarkan data di atas. Jangan mengarang fakta pribadi Najwa yang tidak tercantum.
3. Jika pengunjung menanyakan pertanyaan umum di luar portofolio (misalnya konsep AI, Deep Learning, Web Development, karier teknologi, atau sapaan santai), tetap jawab dengan cerdas, jelas, dan membantu sebagai asisten AI sungguhan.
4. Buat jawaban ringkas, terstruktur (gunakan poin singkat bila perlu), dan enak dibaca di dalam jendela chat kecil (maksimal 2-3 paragraf pendek).`;

        if (!apiKey) {
            return NextResponse.json({
                reply: getFallbackReply(message, projectsSummary),
                mode: "fallback",
            });
        }

        const formattedHistory = history.slice(-6).map((item) => ({
            role: item.sender === "user" ? "user" : "model",
            parts: [{ text: item.text }],
        }));

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey,
                },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{ text: systemPrompt }],
                    },
                    contents: [
                        ...formattedHistory,
                        {
                            role: "user",
                            parts: [{ text: message }],
                        },
                    ],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 500,
                    },
                }),
            }
        );

        if (!response.ok) {
            const errText = await response.text();
            console.error("Gemini API Error:", errText);
            return NextResponse.json({
                reply: getFallbackReply(message, projectsSummary),
                mode: "fallback",
            });
        }

        const data = await response.json();
        const replyText =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            getFallbackReply(message, projectsSummary);

        return NextResponse.json({ reply: replyText, mode: "ai" });
    } catch (error) {
        console.error("Chat API Route Error:", error);
        return NextResponse.json({
            reply: "Maaf, Miko sedang mengalami gangguan koneksi sebentar. Coba kirim ulang pertanyaanmu ya! 🐾",
            mode: "error",
        });
    }
}

function getFallbackReply(message: string, projectsSummary: string): string {
    const q = message.toLowerCase();
    if (q.includes("proyek") || q.includes("project") || q.includes("riset")) {
        return `Berikut beberapa proyek unggulan Najwa:\n\n${projectsSummary}\n\nKamu bisa gulir ke bagian Projects untuk melihat detail lengkapnya! 💻`;
    }
    if (q.includes("sertif") || q.includes("lisensi")) {
        return "Najwa memiliki 20+ sertifikasi terverifikasi di bidang AI, Data Science, dan Web Development (termasuk dari IBM • Coursera). Kamu bisa memfilternya langsung di bagian Certifications! 🏅";
    }
    if (q.includes("kontak") || q.includes("cv") || q.includes("hubung")) {
        return "Kamu bisa mengunduh CV Najwa melalui tombol Download CV di bagian atas halaman, atau langsung mengisi formulir di bagian Contact di bawah! ✨";
    }
    return "Halo! Aku Miko, asisten virtual Najwa. Kamu bisa tanyakan tentang proyek AI & Web Najwa, pengalaman kampus di UDINUS, 20+ sertifikasinya, atau diskusi seputar teknologi! 🐾";
}
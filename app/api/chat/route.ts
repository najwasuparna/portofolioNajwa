import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

interface ChatHistoryItem {
    sender: "user" | "bot";
    text: string;
}

interface GenericRecord {
    [key: string]: unknown;
}

interface PortfolioContextData {
    projects?: GenericRecord[] | null;
    experiences?: GenericRecord[] | null;
    certifications?: GenericRecord[] | null;
    skills?: GenericRecord[] | null;
}

function asText(value: unknown, fallback = ""): string {
    if (typeof value === "string") return value.trim();
    if (typeof value === "number") return String(value);
    if (Array.isArray(value)) return value.map((v) => asText(v)).filter(Boolean).join(", ");
    return fallback;
}

export async function POST(req: NextRequest) {
    let message = "";
    let projectsSummary = "";
    let experiencesSummary = "";
    let certificationsSummary = "";
    let skillsSummary = "";

    try {
        const body = await req.json();
        message = typeof body.message === "string" ? body.message : "";
        const history: ChatHistoryItem[] = Array.isArray(body.history) ? body.history : [];
        const portfolioContext: PortfolioContextData =
            body.portfolioContext && typeof body.portfolioContext === "object"
                ? body.portfolioContext
                : {};

        if (!message.trim()) {
            return NextResponse.json({ error: "Pesan tidak boleh kosong." }, { status: 400 });
        }

        const projectsList = Array.isArray(portfolioContext.projects) ? portfolioContext.projects : [];
        const experiencesList = Array.isArray(portfolioContext.experiences) ? portfolioContext.experiences : [];
        const certificationsList = Array.isArray(portfolioContext.certifications) ? portfolioContext.certifications : [];
        const skillsList = Array.isArray(portfolioContext.skills) ? portfolioContext.skills : [];

        projectsSummary =
            projectsList.length > 0
                ? projectsList
                    .map((p) => {
                        const title = asText(p.title || p.name, "Proyek");
                        const desc = asText(p.description || p.summary);
                        const tech = asText(p.tech_stack || p.technologies || p.tags);
                        return `- ${title}${desc ? `: ${desc}` : ""}${tech ? ` (Tech: ${tech})` : ""}`;
                    })
                    .join("\n")
                : `- OpticDiagnostix: Klasifikasi citra medis retina berbasis Deep Learning (MobileNetV2, ResNet50V2, InceptionV3).\n- Deteksi Diabetic Foot Ulcer: Deteksi otomatis luka kaki diabetik dengan YOLOv8s dan SSD300-VGG16.\n- Website Resmi BEM-KM UDINUS.`;

        experiencesSummary =
            experiencesList.length > 0
                ? experiencesList
                    .map((e) => {
                        const role = asText(e.role || e.title || e.position, "Pengalaman");
                        const company = asText(e.company || e.organization || e.institution);
                        const period = asText(e.period || e.date || e.year);
                        const desc = asText(e.description);
                        return `- ${role}${company ? ` di ${company}` : ""}${period ? ` (${period})` : ""}${desc ? `: ${desc}` : ""}`;
                    })
                    .join("\n")
                : `- Asisten Praktikum Laboratorium Informatika UDINUS.\n- Pengurus Organisasi Kemahasiswaan BEM-KM UDINUS (Eksekutif Muda Kementerian Kreativitas & Inovasi, Kabinet Aksa Sinergi 2026).\n- Peneliti/Pengembang proyek Computer Vision & AI Medis.`;

        certificationsSummary =
            certificationsList.length > 0
                ? `Total ${certificationsList.length} sertifikat terverifikasi. Beberapa di antaranya:\n` +
                certificationsList
                    .slice(0, 12)
                    .map((c) => {
                        const title = asText(c.title || c.name, "Sertifikat");
                        const issuer = asText(c.issuer || c.organization);
                        const year = asText(c.year || c.date);
                        return `- ${title}${issuer || year ? ` (${[issuer, year].filter(Boolean).join(", ")})` : ""}`;
                    })
                    .join("\n")
                : `- Memiliki 20+ sertifikasi terverifikasi dari IBM • Coursera (Building AI Powered Chatbots, Generative AI Essentials, Prompt Engineering), bootcamp, workshop, dan kepanitiaan.`;

        skillsSummary =
            skillsList.length > 0
                ? skillsList
                    .map((s) => {
                        if (typeof s === "string") return `- ${String(s).trim()}`;
                        if (s && typeof s === "object") {
                            const rec = s as GenericRecord;
                            const name = asText(rec.name || rec.title || rec.skill);
                            const category = asText(rec.category || rec.group);
                            const nestedItems = asText(rec.items || rec.skills || rec.tech_stack || rec.tags);
                            if (name && nestedItems) {
                                return `- ${name}: ${nestedItems}`;
                            }
                            if (name) {
                                return `- ${name}${category ? ` (${category})` : ""}`;
                            }
                            if (category && nestedItems) {
                                return `- ${category}: ${nestedItems}`;
                            }
                        }
                        return "";
                    })
                    .filter(Boolean)
                    .join("\n")
                : `- Data Science & AI / Computer Vision: Python, Deep Learning, CNN, YOLOv8, TensorFlow / PyTorch.\n- Web Development: Next.js, React, TypeScript, Tailwind CSS, Supabase.`;

        const apiKey = process.env.GEMINI_API_KEY?.trim();

        if (!apiKey) {
            return NextResponse.json({
                reply: getSmartFallbackReply(message, projectsSummary, experiencesSummary, certificationsSummary, skillsSummary),
                mode: "fallback",
                reason: "missing_api_key",
            });
        }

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

KEAHLIAN & TECH STACK (SKILLS) NAJWA:
${skillsSummary}

ATURAN MENJAWAB:
1. Gunakan bahasa Indonesia yang ramah, sopan, hangat, dan profesional (boleh menyesuaikan jika pengunjung bertanya dalam bahasa Inggris).
2. Prioritaskan menjawab pertanyaan seputar Najwa dan isi portofolionya secara akurat berdasarkan data di atas. Jangan mengarang fakta pribadi Najwa yang tidak tercantum.
3. Jika pengunjung menanyakan pertanyaan umum di luar portofolio (misalnya konsep AI, Deep Learning, Web Development, karier teknologi, atau sapaan santai), tetap jawab dengan cerdas, jelas, dan membantu sebagai asisten AI sungguhan.
4. Buat jawaban ringkas, terstruktur (gunakan poin singkat bila perlu), dan enak dibaca di dalam jendela chat kecil (maksimal 2-3 paragraf pendek).`;

        const formattedHistory = history.slice(-6).map((item) => ({
            role: item.sender === "user" ? "user" : "model",
            parts: [{ text: item.text }],
        }));

        const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

        const models = process.env.GEMINI_MODEL
            ? [process.env.GEMINI_MODEL]
            : ["gemini-flash-latest", "gemini-flash-lite-latest"];

        let lastReason = "unknown_error";

        for (const model of models) {
            for (let attempt = 0; attempt < 2; attempt++) {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 45000);

                try {
                    const response = await fetch(
                        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "X-goog-api-key": apiKey,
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
                                    maxOutputTokens: 1500,
                                },
                            }),
                            signal: controller.signal,
                        }
                    );

                    clearTimeout(timeoutId);

                    if (response.status === 429 && attempt === 0) {
                        await sleep(2000);
                        continue;
                    }

                    if (!response.ok) {
                        const errText = await response.text();
                        console.error(`Gemini API Error (${model}):`, response.status, errText);
                        lastReason = `http_${response.status}`;
                        break;
                    }

                    const data = await response.json();
                    const parts = data?.candidates?.[0]?.content?.parts;
                    const replyText = Array.isArray(parts)
                        ? parts
                            .map((part: { text?: string }) => (typeof part.text === "string" ? part.text : ""))
                            .join("")
                            .trim()
                        : "";

                    if (replyText) {
                        return NextResponse.json({ reply: replyText, mode: "ai", model });
                    }

                    lastReason = "empty_response_text";
                    break;
                } catch (err) {
                    clearTimeout(timeoutId);
                    console.error(`Gemini Fetch Error (${model}):`, err);
                    lastReason = "fetch_timeout_or_network";
                    break;
                }
            }
        }

        return NextResponse.json({
            reply: getSmartFallbackReply(message, projectsSummary, experiencesSummary, certificationsSummary, skillsSummary),
            mode: "fallback",
            reason: lastReason,
        });
    } catch (error) {
        console.error("Chat API Route Error:", error);
        return NextResponse.json({
            reply: getSmartFallbackReply(message, projectsSummary, experiencesSummary, certificationsSummary, skillsSummary),
            mode: "fallback",
            reason: "route_exception",
        });
    }
}

function getSmartFallbackReply(
    message: string,
    projectsSummary: string,
    experiencesSummary: string,
    certificationsSummary: string,
    skillsSummary: string
): string {
    const q = message.toLowerCase().trim();

    if (/^(halo|hai|hi|hello|pagi|siang|sore|malam)\b/.test(q)) {
        return "Halo! Meow~ 🐾 Ada yang ingin kamu tanyakan seputar proyek AI, pengalaman, atau sertifikasi Najwa?";
    }

    if (
        q.includes("thanks") ||
        q.includes("thank you") ||
        q.includes("makasih") ||
        q.includes("terima kasih") ||
        /^(oke|ok|okay|sip|siap|noted)\b/.test(q)
    ) {
        return "Sama-sama! Senang bisa membantu 🐾 Kalau ada hal lain tentang Najwa yang ingin kamu ketahui, tanya Miko kapan saja ya! ✨";
    }

    if (q.includes("kampus") || q.includes("kuliah") || q.includes("universitas") || q.includes("jurusan") || q.includes("asal") || q.includes("domisili")) {
        return "Najwa Handaria Suparna adalah mahasiswi **Teknik Informatika** di **Universitas Dian Nuswantoro (UDINUS)** yang berdomisili di **Semarang, Jawa Tengah**. 🎓✨";
    }

    if (q.includes("pengalaman") || q.includes("organisasi") || q.includes("experience") || q.includes("asisten") || q.includes("kerja")) {
        return `Berikut ringkasan pengalaman & organisasi Najwa:\n\n${experiencesSummary}\n\nKamu bisa melihat detail lengkapnya di bagian Experience! 🌟`;
    }

    if (q.includes("proyek") || q.includes("project") || q.includes("riset") || q.includes("karya")) {
        return `Berikut beberapa proyek & riset unggulan Najwa:\n\n${projectsSummary}\n\nKamu bisa melihat detail lengkapnya di bagian Projects! 💻`;
    }

    if (q.includes("sertif") || q.includes("lisensi") || q.includes("coursera") || q.includes("ibm")) {
        return `Berikut ringkasan sertifikasi Najwa:\n\n${certificationsSummary}\n\nKamu bisa memfilter dan melihat pratinjaunya di bagian Certifications! 🏅`;
    }

    if (
        q.includes("skill") ||
        q.includes("keahlian") ||
        q.includes("bisa apa") ||
        q.includes("tech") ||
        q.includes("minat") ||
        q.includes("fokus") ||
        q.includes("bidang")
    ) {
        return `Berikut keahlian & teknologi yang dikuasai Najwa:\n\n${skillsSummary}\n\nKamu bisa melihat daftar lengkapnya di bagian Skills! 🚀`;
    }

    if (q.includes("kontak") || q.includes("cv") || q.includes("hubung") || q.includes("unduh") || q.includes("email")) {
        return "Kamu bisa mengunduh CV Najwa lewat tombol **Download CV** di bagian atas halaman, atau mengirim pesan langsung melalui bagian **Contact** di bawah! 📄✨";
    }

    return "Najwa adalah mahasiswi Teknik Informatika UDINUS (Semarang) yang berfokus pada Data Science, AI/Computer Vision, dan Web Development. Kamu bisa menanyakan tentang **kampus, proyek AI, pengalaman organisasi, sertifikasi, skill, atau CV** Najwa! 🐾";
}
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificationsSection from "@/components/CertificationsSection";
import TechStackSection from "@/components/TechStackSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function Home() {
  const [
    { data: profileData },
    { data: projectsData },
    { data: experiencesData },
    { data: certificationsData },
    { data: galleriesData },
  ] = await Promise.all([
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

  const formattedCerts =
    certificationsData && certificationsData.length > 0
      ? certificationsData.map((c) => ({
        id: c.id,
        title: c.title,
        issuer: c.issuer || "Coursera",
        year: c.issued_date
          ? new Date(c.issued_date).getFullYear().toString()
          : c.issue_date || "2026",
        category: c.category || "Course & Bootcamp",
        issuedDate: c.issued_date || undefined,
        credentialId: c.credential_id || "",
        imageUrl: c.image_url,
        fileType: c.file_type || "image",
        credentialUrl: c.credential_url || "#",
      }))
      : undefined;

  return (
    <main className="min-h-screen bg-[#F7F7F7] text-slate-900 selection:bg-[#EFA8E4] selection:text-slate-950">
      <Navbar />

      <HeroSection
        avatarUrl={profileData?.avatar_url || "/profile.jpg"}
        cvUrl={profileData?.cv_url || "/cv-najwa.pdf"}
      />

      <AboutSection />

      <ProjectsSection
        projects={
          projectsData && projectsData.length > 0 ? projectsData : undefined
        }
      />

      <ExperienceSection
        experiences={
          experiencesData && experiencesData.length > 0
            ? experiencesData
            : undefined
        }
      />

      <TechStackSection />

      <CertificationsSection items={formattedCerts} />

      <GallerySection
        items={
          galleriesData && galleriesData.length > 0 ? galleriesData : undefined
        }
      />

      <Footer />
    </main>
  );
}
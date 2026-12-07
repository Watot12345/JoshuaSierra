import { SidebarNav } from "@/components/layouts/sidebar-nav";
import { BackToTop } from "@/components/layouts/back-to-top";
import { AnimatedBackground } from "@/components/ui-custom/animated-background";
import { BrylHero } from "@/components/sections/bryl-hero";
import { BrylProjects } from "@/components/sections/bryl-projects";
import { BrylExperience } from "@/components/sections/bryl-experience";
import { BrylStack } from "@/components/sections/bryl-stack";
import { BrylEducation } from "@/components/sections/bryl-education";
import { GithubContributions } from "@/components/sections/github-contributions";
import { BrylTestimonials } from "@/components/sections/bryl-testimonials";
import { BrylFaq } from "@/components/sections/bryl-faq";
import { BrylContact } from "@/components/sections/bryl-contact";

/**
 * Portfolio home — clean, formal, monochromatic layout inspired by Bryl Lim.
 * Features a fixed left sidebar on desktop (lg+), sticky navigation on mobile,
 * and a focused reading column delivering an authentic engineering narrative.
 */
const jsonLdProfilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://joshuasierra.vercel.app/#profilepage",
  url: "https://joshuasierra.vercel.app",
  name: "Joshua Sierra — Full-Stack Software Engineer",
  dateCreated: "2024-01-01T00:00:00+08:00",
  dateModified: "2026-12-08T00:00:00+08:00",
  mainEntity: {
    "@id": "https://joshuasierra.vercel.app/#person",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProfilePage) }}
      />
      <AnimatedBackground />

      {/* Navigation (Fixed Left Sidebar on Desktop lg+, Sticky Header & Slide Drawer on Mobile) */}
      <SidebarNav />

      {/* Main Content Area: Offset by sidebar width on desktop */}
      <div className="min-h-screen lg:pl-60 xl:pl-64">
        <main className="mx-auto max-w-3xl px-5 sm:px-8 py-8 lg:py-14">
          <BrylHero />
          <BrylProjects />
          <BrylExperience />
          <BrylStack />
          <BrylEducation />
          <GithubContributions />
          <BrylTestimonials />
          <BrylFaq />
          <BrylContact />
        </main>
      </div>

      <BackToTop />
    </>
  );
}

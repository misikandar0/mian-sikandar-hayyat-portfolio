import { useState } from "react";
import { portfolioData } from "./data/portfolio";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import ResearchSection from "./components/ResearchSection";
import CanifixSection from "./components/CanifixSection";
import LeadershipSection from "./components/LeadershipSection";
import CertificationsSection from "./components/CertificationsSection";
import SkillsSection from "./components/SkillsSection";
import BeyondClassroomSection from "./components/BeyondClassroomSection";
import RecommendationsSection from "./components/RecommendationsSection";
import ContactSection from "./components/ContactSection";
import CVModal from "./components/CVModal";
import Footer from "./components/Footer";

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);

  const {
    profile,
    about,
    education,
    academicActivities,
    experience,
    publications,
    posters,
    innovation,
    leadership,
    certifications,
    skills,
    posts,
    recommendations,
  } = portfolioData;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar profile={profile} onDownloadCV={() => setCvOpen(true)} />

      <main>
        <Hero profile={profile} onDownloadCV={() => setCvOpen(true)} />
        <AboutSection about={about} />
        <EducationSection
          education={education}
          academicActivities={academicActivities}
        />
        <ExperienceSection experience={experience} />
        <ResearchSection publications={publications} posters={posters} />
        <CanifixSection innovation={innovation} />
        <LeadershipSection leadership={leadership} />
        <CertificationsSection certifications={certifications} />
        <SkillsSection skills={skills} />
        <BeyondClassroomSection posts={posts} />
        <RecommendationsSection
          recommendations={recommendations}
          linkedinUrl={profile.linkedin}
        />
        <ContactSection
          profile={profile}
          onDownloadCV={() => setCvOpen(true)}
        />
      </main>

      <Footer profile={profile} />
      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} data={portfolioData} />
    </div>
  );
}

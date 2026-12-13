import { useState } from 'react';
import { AboutSection, EducationSection } from './components/AboutEducation';
import {
  AchievementsSection,
  CertificationsSection,
} from './components/AchievementsCertifications';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CertificateModal, CvModal, MobileDrawer } from './components/Modals';
import { SkillsSection } from './components/SkillsSection';
import {
  ContactSection,
  Footer,
  WorkshopsAndExperienceSection,
} from './components/WorkshopsExperienceContact';
import type { CertificateItem } from './data/portfolio';

export default function App() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        onOpenCv={() => setCvModalOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenCv={() => setCvModalOpen(true)} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <AchievementsSection onPreviewCert={setSelectedCert} />
        <CertificationsSection onPreviewCert={setSelectedCert} />
        <WorkshopsAndExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      <MobileDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenCv={() => setCvModalOpen(true)}
      />
    </div>
  );
}

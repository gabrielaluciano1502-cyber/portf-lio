import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import type { PortfolioProject } from './data/siteContent';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  const scrollToContact = useCallback(() => {
    const target = document.getElementById('contato');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleRequestSimilar = useCallback(
    (projectTitle: string) => {
      setSelectedProject(null);
      setPrefilledSubject(projectTitle);
      window.setTimeout(() => {
        scrollToContact();
      }, 120);
    },
    [scrollToContact]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefilledSubject('');
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Atalho acessível de teclado */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
      >
        Pular para o conteúdo principal
      </a>

      <Header onNavigateQuote={scrollToContact} />

      <main id="conteudo-principal">
        <HeroSection onOpenContact={scrollToContact} />
        <AboutSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ServicesSection />
        <ProcessSection />
        <DifferentiatorsSection />
        <ContactSection
          prefilledSubject={prefilledSubject}
          onClearPrefill={handleClearPrefill}
        />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}

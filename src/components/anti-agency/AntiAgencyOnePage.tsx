import { useEffect, useState } from 'react';
import type { ProjectItem, ServiceItem } from '../../data/studioData';
import { LanguageContext, type Lang } from '../../i18n/translations';
import { ContactModal, ManifestoModal, ProjectModal } from '../Modals';
import { AntiAgencyDisciplineLab } from './AntiAgencyDisciplineLab';
import { AntiAgencyDossier } from './AntiAgencyDossier';
import { AntiAgencyHero } from './AntiAgencyHero';
import { AntiAgencyManifesto } from './AntiAgencyManifesto';
import { AntiAgencyNavbar } from './AntiAgencyNavbar';
import { AntiAgencyStudioWall } from './AntiAgencyStudioWall';

export function AntiAgencyOnePage() {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'bg';
    const saved = window.localStorage.getItem('louder-lang');
    return saved === 'en' || saved === 'bg' ? saved : 'bg';
  });
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState<string | undefined>(undefined);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('louder-lang', next);
    }
  };

  const toggleLang = () => setLang(lang === 'bg' ? 'en' : 'bg');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'bg'
        ? 'LOUDER® | Анти-Агенцията Креативно Студио'
        : 'LOUDER® | The Anti-Agency Creative Studio';
  }, [lang]);

  const handleOpenContact = (preselectedService?: string) => {
    setContactService(preselectedService);
    setContactOpen(true);
  };

  const handleExploreWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    handleOpenContact(service.title);
  };

  const handleStartSimilarProject = (serviceTitle: string) => {
    setSelectedProject(null);
    handleOpenContact(serviceTitle);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      <div className="min-h-screen bg-[#F3EFE6] text-[#141414]">
        {/* Seamless Reference-Matched Navigation */}
        <AntiAgencyNavbar onOpenContact={handleOpenContact} />

      <main>
        {/* Full-Bleed Animated Cutout Hero Matching Reference Artwork */}
        <AntiAgencyHero
          onSelectServiceTitle={(title) => handleOpenContact(title)}
          onOpenContact={() => handleOpenContact()}
          onExploreWork={handleExploreWork}
        />

        {/* Dual-Rail Ticker + 01. The Anti-Manifesto */}
        <AntiAgencyManifesto
          onExploreWork={handleExploreWork}
          onOpenFullManifesto={() => setAboutOpen(true)}
        />

        {/* 02. Selected Damage — Asymmetric Broadsheet & Archive Dossier */}
        <AntiAgencyDossier onSelectProject={setSelectedProject} />

        {/* 03. Discipline Lab — Interactive Torn-Paper Strips + Spec Sheet */}
        <AntiAgencyDisciplineLab onSelectService={handleSelectService} />

        {/* 04. Studio Wall + 05. Burn The Brief Cobalt CTA + Footer */}
        <AntiAgencyStudioWall onOpenContact={handleOpenContact} />
      </main>

      {/* Interactive Studio Modals */}
      <ContactModal
        open={contactOpen}
        preselectedService={contactService}
        onClose={() => setContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={handleStartSimilarProject}
      />

        <ManifestoModal
          open={aboutOpen}
          onClose={() => setAboutOpen(false)}
          onOpenContact={() => handleOpenContact()}
        />
      </div>
    </LanguageContext.Provider>
  );
}

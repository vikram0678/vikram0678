import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ReadingProgressBar from './components/ReadingProgressBar';
import Hero from './components/Hero';
import ProofStrip from './components/ProofStrip';
import Projects from './components/Projects';
import SkillsSection from './components/SkillsSection';
import Experience from './components/Experience';
import EngineeringPrinciples from './components/EngineeringPrinciples';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import CommandPalette from './components/CommandPalette';
import CompareTray from './components/CompareTray';
import ProjectCompareModal from './components/ProjectCompareModal';
import CaseStudyModal from './components/CaseStudyModal';
import ClickSpark from './components/ui/ClickSpark';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vikram-theme') || 'light';
  });

  const [activeCaseStudyId, setActiveCaseStudyId] = useState(null);
  const [selectedForCompare, setSelectedForCompare] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('vikram-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleCompare = (project) => {
    setSelectedForCompare((prev) => {
      const exists = prev.some((p) => p.id === project.id);
      if (exists) {
        return prev.filter((p) => p.id !== project.id);
      }
      if (prev.length >= 2) {
        return prev;
      }
      return [...prev, project];
    });
  };

  const handleClearCompare = () => {
    setSelectedForCompare([]);
    setIsCompareModalOpen(false);
  };

  return (
    <ClickSpark
      sparkColor={['#6366f1', '#3b82f6', '#8b5cf6', '#06b6d4', '#10b981']}
      sparkSize={10}
      sparkRadius={24}
      sparkCount={8}
      duration={400}
      className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200 relative selection:bg-[var(--accent)] selection:text-white"
    >
      {/* Top Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Sticky Navigation Bar */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section (with interactive 3D Capability Cube Hub) */}
        <Hero />

        {/* 2. Proof Metrics Strip */}
        <ProofStrip />

        {/* 3. Selected Engineering Work (Projects, Search & Filters) */}
        <Projects
          onOpenCaseStudy={(id) => setActiveCaseStudyId(id)}
          onToggleCompare={handleToggleCompare}
          selectedForCompare={selectedForCompare}
        />

        {/* 4. Dedicated Technical Capabilities & Skills Matrix */}
        <SkillsSection />

        {/* 5. Professional Experience (APSCHE Internship) */}
        <Experience />

        {/* 6. Engineering Principles */}
        <EngineeringPrinciples />

        {/* 7. Education & Hackathons */}
        <Education />

        {/* 8. Direct Contact & Opportunities */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top floating button */}
      <BackToTop />

      {/* Global ⌘K Command Palette Navigation */}
      <CommandPalette />

      {/* Multi-Project Compare Bottom Tray */}
      <CompareTray
        selectedProjects={selectedForCompare}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onClear={handleClearCompare}
      />

      {/* Side-by-side Project Compare Modal */}
      <ProjectCompareModal
        selectedProjects={selectedForCompare}
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        onClear={handleClearCompare}
      />

      {/* Deep Dive Case Study Drawer Modal */}
      <CaseStudyModal
        projectId={activeCaseStudyId}
        onClose={() => setActiveCaseStudyId(null)}
      />
    </ClickSpark>
  );
}

export default App;

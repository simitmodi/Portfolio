import PortfolioShell from '@/components/shared/PortfolioShell';
import HeroSection from '@/components/sections/HeroSection';
import EngineeringFocusSection from '@/components/sections/EngineeringFocusSection';
import ProjectShowcaseSection from '@/components/sections/ProjectShowcaseSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import SkillsSection from '@/components/sections/SkillsSection';
import EducationSection from '@/components/sections/EducationSection';
import ExploringSection from '@/components/sections/ExploringSection';
import GitHubSection from '@/components/sections/GitHubSection';
import AboutSection from '@/components/sections/AboutSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import BlogSection from '@/components/sections/BlogSection';
import ContactSection from '@/components/sections/ContactSection';
import { getGitHubActivity } from '@/lib/github';

export const revalidate = 43200; // Refresh cached GitHub activity every 12 hours

export default async function HomePage() {
  const githubActivity = await getGitHubActivity();

  return (
    <PortfolioShell>
      <HeroSection />
      <EngineeringFocusSection />
      <ProjectShowcaseSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ExploringSection />
      <GitHubSection activity={githubActivity} />
      <AboutSection />
      <AchievementsSection />
      <BlogSection />
      <ContactSection />
    </PortfolioShell>
  );
}

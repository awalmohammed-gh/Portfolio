import AboutIntro from "@/components/about/AboutIntro";
import AboutStory from "@/components/about/AboutStory";
import Education from "@/components/about/Education";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import SectionLabel, { sectionTitle } from "@/components/about/SectionLabel";
import Skills from "@/components/about/Skills";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import { getContent, getEducation, getExperience } from "@/lib/data/public";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const about = await getContent("about");
  return pageMetadata("/about", about.seo);
}

async function EducationSection({ index }: { index: string }) {
  const [copy, education] = await Promise.all([getContent("education"), getEducation()]);
  if (education.length === 0) return null;

  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-24 border-t border-line py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <SectionLabel index={index}>Education</SectionLabel>
            <h2 id="education-heading" className={sectionTitle}>
              {copy.title || "Education"}
            </h2>
          </div>
          {copy.description && (
            <p className="max-w-[52ch] text-base leading-relaxed text-pretty text-muted sm:text-lg lg:justify-self-end">
              {copy.description}
            </p>
          )}
        </div>
        <div className="mt-12">
          <Education education={education} />
        </div>
      </Container>
    </section>
  );
}

export default async function AboutPage() {
  const hasExperience = (await getExperience()).length > 0;

  return (
    <>
      <AboutIntro />
      <AboutStory index="01" />
      <Skills index="02" />
      <ExperienceTimeline />
      <EducationSection index={hasExperience ? "04" : "03"} />
      <CallToAction compact singleAction title="Have a project in mind?" description="" />
    </>
  );
}

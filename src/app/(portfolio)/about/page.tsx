import AboutIntro from "@/components/about/AboutIntro";
import Education from "@/components/about/Education";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import Skills from "@/components/about/Skills";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent, getEducation } from "@/lib/data/public";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const about = await getContent("about");
  return pageMetadata("/about", about.seo);
}

async function EducationSection() {
  const [copy, education] = await Promise.all([getContent("education"), getEducation()]);
  if (education.length === 0) return null;

  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-24 pt-9 sm:pt-12">
      <Container>
        <SectionHeading id="education-heading" compact title={copy.title || "Education"} />
        <div className="mt-5">
          <Education education={education} />
        </div>
      </Container>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <Skills />
      <ExperienceTimeline />
      <EducationSection />
      <CallToAction compact singleAction title="Have a project in mind?" description="" />
    </>
  );
}

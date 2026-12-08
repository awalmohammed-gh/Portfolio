import FeaturedProjects from "@/components/home/FeaturedProjects";
import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import Solutions from "@/components/home/Solutions";
import TechStack from "@/components/home/TechStack";
import CallToAction from "@/components/ui/CallToAction";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata("/");
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechStack />
      <FeaturedProjects />
      <Solutions />
      <ServicesPreview />
      <CallToAction compact />
    </>
  );
}

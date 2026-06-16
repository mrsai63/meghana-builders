import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { AboutSection } from "@/components/AboutSection";
import { ChairmanSection } from "@/components/ChairmanSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { WhyUs } from "@/components/WhyUs";
import { TestimonialsMarquee } from "@/components/TestimonialsMarquee";
import { CtaBlock } from "@/components/CtaBlock";
import { database } from "@/lib/firebase";
import { ref, get } from "firebase/database";
import { defaultContent } from "@/lib/contentContext";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return { seo: dbData?.seo || defaultContent.seo };
    } catch (e) {
      return { seo: defaultContent.seo };
    }
  },
  head: ({ loaderData }) => {
    const seo = loaderData?.seo || defaultContent.seo;
    return {
      meta: [
        { title: seo.home.title },
        { name: "description", content: seo.home.description },
        { property: "og:title", content: seo.home.title },
        { property: "og:description", content: seo.home.description },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <AboutSection />
      <ChairmanSection />
      <ProjectsShowcase />
      <WhyUs />
      <TestimonialsMarquee />
      <CtaBlock />
    </>
  );
}

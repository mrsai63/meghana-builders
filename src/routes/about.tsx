import { createFileRoute } from "@tanstack/react-router";
import { useContent, defaultContent } from "@/lib/contentContext";
import { PageSkeleton } from "@/components/PageSkeleton";
import { PhilosophySection } from "@/components/PhilosophySection";
import { TimelineSection } from "@/components/TimelineSection";
import { AboutChairmanSection } from "@/components/AboutChairmanSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { CtaBlock } from "@/components/CtaBlock";
import { Reveal, RevealText } from "@/components/Reveal";
import { ikUrl } from "@/lib/imagekit";
import { database } from "@/lib/firebase";
import { ref, get } from "firebase/database";

export const Route = createFileRoute("/about")({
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
        { title: seo.about.title },
        { name: "description", content: seo.about.description },
        { property: "og:title", content: seo.about.title },
        { property: "og:description", content: seo.about.description },
      ],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  const { content, loading } = useContent();
  const { about } = content;

  if (loading) return <PageSkeleton />;

  return (
    <>
      <section className="relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-8 pt-24 lg:pb-12 lg:pt-36">
        {about.imageBanner && (
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${ikUrl(about.imageBanner)})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-background/55" />
            <div className="absolute inset-0 bg-veil" />
          </div>
        )}
        <div className="absolute inset-0 grid-overlay opacity-30 z-0" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 lg:px-12">
          <Reveal direction="down" duration={1.0}>
            <p className="text-eyebrow">{about.headerEyebrow}</p>
          </Reveal>
          <h1 className="mt-6 text-display-xl text-balance">
            <RevealText text={about.headerTitle || ""} duration={1.1} />
            {about.headerSubtitle && (
              <>
                <br />
                <span className="italic text-gold">
                  <RevealText text={about.headerSubtitle} delay={0.3} duration={1.1} />
                </span>
              </>
            )}
          </h1>
        </div>
      </section>

      {/* Brand Narrative Intro */}
      <section className="py-10 lg:py-14 bg-background">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <Reveal direction="left" duration={0.9}>
                  <p className="text-eyebrow">{about.narrativeEyebrow}</p>
                </Reveal>
                <h2 className="mt-6 text-display-md text-balance">
                  <RevealText text={about.narrativeTitle || ""} duration={1.1} />
                </h2>
              </div>
              <div className="space-y-6 text-base text-muted-foreground lg:text-lg">
                {(about.body || []).map((p, idx) => (
                  <Reveal key={idx} direction="left" delay={idx * 0.08} duration={0.8}>
                    <p className="text-pretty">{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="right" delay={0.2} duration={1.0}>
                <div className="relative aspect-[4/5] overflow-hidden border border-border/80 bg-surface/10">
                  <img
                    src={ikUrl(about.image, { quality: 85 })}
                    alt="Meghana Builders Architectural Detailing"
                    className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <AboutChairmanSection />
      <PhilosophySection />
      <TimelineSection />
      <LeadershipSection />
      <CtaBlock />
    </>
  );
}


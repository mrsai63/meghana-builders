import { createFileRoute, Link } from "@tanstack/react-router";
import { useContent, defaultContent } from "@/lib/contentContext";
import { PageSkeleton } from "@/components/PageSkeleton";
import { Reveal, RevealText } from "@/components/Reveal";
import { CtaBlock } from "@/components/CtaBlock";
import { ikUrl } from "@/lib/imagekit";
import { database } from "@/lib/firebase";
import { ref, get } from "firebase/database";
import { motion } from "framer-motion";

export const Route = createFileRoute("/blog/")({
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
    const blogSeo = seo.blog || defaultContent.seo.blog || { title: "Insights — Meghana Builders", description: "Latest construction and architecture updates." };
    return {
      meta: [
        { title: blogSeo.title },
        { name: "description", content: blogSeo.description },
        { property: "og:title", content: blogSeo.title },
        { property: "og:description", content: blogSeo.description },
      ],
    };
  },
  component: BlogIndex,
});

function BlogIndex() {
  const { content, loading } = useContent();
  const { blogs } = content;

  if (loading) return <PageSkeleton />;

  return (
    <>
      <section className="relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-8 pt-24 lg:pb-12 lg:pt-36">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 lg:px-12">
          <Reveal>
            <p className="text-eyebrow">Insights & Perspectives</p>
          </Reveal>
          <h1 className="mt-6 text-display-xl text-balance">
            <RevealText text="Form, force, &" />
            <br />
            <span className="italic text-gold">
              <RevealText text="the written word." delay={0.3} />
            </span>
          </h1>
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-xl text-muted-foreground text-pretty lg:text-lg">
              Engineering ideas, Vastu frameworks, and building updates written by our partners and designers.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-background">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          {blogs.length === 0 ? (
            <div className="text-center py-20 border border-border bg-surface/10">
              <p className="text-muted-foreground font-mono uppercase tracking-widest text-xs">No articles published yet.</p>
            </div>
          ) : (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2">
              {blogs.map((post, idx) => (
                <motion.div
                  key={post.id || post.slug}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
                  className="group flex flex-col border border-border/80 bg-surface/15 p-6 backdrop-blur transition-all duration-500 hover:border-gold/30"
                >
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="relative block aspect-[16/9] overflow-hidden border border-border/40 bg-background"
                  >
                    <img
                      src={ikUrl(post.image, { quality: 80 })}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-103"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
                  </Link>

                  <div className="mt-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    <span>{post.author}</span>
                    <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl tracking-tight text-foreground transition-colors group-hover:text-gold">
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty flex-grow">
                    {post.summary}
                  </p>

                  <div className="mt-8 border-t border-border/60 pt-4 flex items-center justify-between">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold group-hover:text-foreground transition-colors"
                    >
                      Read Article →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBlock />
    </>
  );
}

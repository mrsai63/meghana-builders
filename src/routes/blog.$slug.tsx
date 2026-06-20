import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useContent, defaultContent } from "@/lib/contentContext";
import { PageSkeleton } from "@/components/PageSkeleton";
import { blogs as staticBlogs } from "@/lib/content";
import { Reveal, RevealText } from "@/components/Reveal";
import { CtaBlock } from "@/components/CtaBlock";
import { ikUrl } from "@/lib/imagekit";
import { database } from "@/lib/firebase";
import { ref, get } from "firebase/database";
import { motion } from "framer-motion";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      const dbBlogs = dbData?.blogs || defaultContent.blogs;
      const post = dbBlogs.find((b: any) => b.slug === params.slug);
      if (!post) throw notFound();
      return { post, slug: params.slug };
    } catch (e) {
      const post = staticBlogs.find((b) => b.slug === params.slug);
      if (!post) throw notFound();
      return { post, slug: params.slug };
    }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — Meghana Builders` },
          { name: "description", content: loaderData.post.summary },
          { property: "og:title", content: `${loaderData.post.title} — Meghana Builders` },
          { property: "og:description", content: loaderData.post.summary },
          { property: "og:image", content: ikUrl(loaderData.post.image) },
        ]
      : [],
  }),
  component: BlogDetail,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-4 text-center bg-background">
      <div>
        <p className="text-eyebrow">404</p>
        <h1 className="mt-4 text-display-md">Article not found.</h1>
        <Link to="/blog" className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.22em] text-gold">
          ← Back to blog
        </Link>
      </div>
    </div>
  ),
});

function BlogDetail() {
  const { post } = Route.useLoaderData();
  const { content, loading } = useContent();
  const { blogs } = content;

  if (loading) return <PageSkeleton />;

  // Find other posts to display as "Recent Reads" at the bottom
  const recentPosts = blogs.filter((b) => b.slug !== post.slug).slice(0, 2);

  // Simple reading time estimator (200 words per minute)
  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <>
      <article className="relative min-h-screen bg-background text-foreground pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
        
        <div className="mx-auto max-w-[900px] px-6">
          {/* Back Button */}
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-gold transition-colors duration-300"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> Back to insights
          </Link>

          {/* Article Header */}
          <header className="mt-10 lg:mt-16">
            <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
              <span>{post.author}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-border" />
              <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-border" />
              <span className="text-muted-foreground">{readingTime} min read</span>
            </div>

            <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight lg:text-6xl text-balance">
              {post.title}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg border-l border-gold pl-6 py-1 italic">
              {post.summary}
            </p>
          </header>

          {/* Cover Image */}
          <div className="mt-12 lg:mt-16 aspect-[16/9] overflow-hidden border border-border/60 bg-surface/25">
            <img
              src={ikUrl(post.image, { quality: 85 })}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Body Content */}
          <div className="mt-12 lg:mt-16 space-y-6 text-base leading-relaxed text-foreground/90 lg:text-lg">
            {post.content.split("\n\n").map((paragraph: string, idx: number) => {
              if (!paragraph.trim()) return null;
              return (
                <p key={idx} className="text-pretty">
                  {paragraph.split("\n").map((line, lIdx) => (
                    <span key={lIdx}>
                      {line}
                      {lIdx < paragraph.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>
              );
            })}
          </div>

          {/* Author Bio Banner */}
          <div className="mt-20 border-t border-b border-border/60 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border border-gold bg-gold/10 flex items-center justify-center font-display text-gold font-bold">
                {post.author.split(" ").map((n: string) => n[0]).join("")}
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Written by</p>
                <p className="font-display text-lg font-medium mt-1">{post.author}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Reads Section */}
        {recentPosts.length > 0 && (
          <div className="mx-auto max-w-[1200px] px-6 mt-24 lg:mt-36 border-t border-border pt-16">
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground text-center mb-12">
              Recent Insights
            </h3>
            
            <div className="grid gap-8 sm:grid-cols-2">
              {recentPosts.map((rPost) => (
                <Link
                  key={rPost.id}
                  to="/blog/$slug"
                  params={{ slug: rPost.slug }}
                  className="group block border border-border/60 bg-surface/10 p-5 transition-colors hover:border-gold/30"
                >
                  <div className="aspect-[16/9] overflow-hidden border border-border/40">
                    <img
                      src={ikUrl(rPost.image, { quality: 80 })}
                      alt={rPost.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                  </div>
                  <p className="mt-4 font-mono text-[9px] uppercase tracking-wider text-gold">{rPost.author}</p>
                  <h4 className="mt-2 font-display text-xl leading-snug group-hover:text-gold transition-colors duration-300">
                    {rPost.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <CtaBlock />
    </>
  );
}

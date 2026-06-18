import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as Route, u as useContent, i as ikUrl } from "./router-Ds6AiF6t.mjs";
import { C as CtaBlock } from "./CtaBlock-RVYus-8g.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/lenis.mjs";
import "../_libs/gsap.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/firebase__app.mjs";
import "../_libs/firebase__component.mjs";
import "../_libs/firebase__util.mjs";
import "../_libs/firebase__logger.mjs";
import "../_libs/idb.mjs";
import "../_libs/faye-websocket.mjs";
import "net";
import "tls";
import "../_libs/websocket-driver.mjs";
import "events";
import "url";
import "../_libs/safe-buffer.mjs";
import "buffer";
import "../_libs/http-parser-js.mjs";
import "../_libs/websocket-extensions.mjs";
import "./Reveal-C5_Xn81H.mjs";
function BlogDetail() {
  const {
    post
  } = Route.useLoaderData();
  const {
    content
  } = useContent();
  const {
    blogs
  } = content;
  const recentPosts = blogs.filter((b) => b.slug !== post.slug).slice(0, 2);
  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "relative min-h-screen bg-background text-foreground pt-32 pb-20 lg:pt-40 lg:pb-32", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-10 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[900px] px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog", className: "group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-gold transition-colors duration-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform group-hover:-translate-x-1", children: "←" }),
          " Back to insights"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mt-10 lg:mt-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-gold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.author }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric"
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              readingTime,
              " min read"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-6 font-display text-4xl leading-tight tracking-tight lg:text-6xl text-balance", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg border-l border-gold pl-6 py-1 italic", children: post.summary })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 lg:mt-16 aspect-[16/9] overflow-hidden border border-border/60 bg-surface/25", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(post.image, {
          quality: 85
        }), alt: post.title, className: "h-full w-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 lg:mt-16 space-y-6 text-base leading-relaxed text-foreground/90 lg:text-lg", children: post.content.split("\n\n").map((paragraph, idx) => {
          if (!paragraph.trim()) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-pretty", children: paragraph.split("\n").map((line, lIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            line,
            lIdx < paragraph.split("\n").length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("br", {})
          ] }, lIdx)) }, idx);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 border-t border-b border-border/60 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full border border-gold bg-gold/10 flex items-center justify-center font-display text-gold font-bold", children: post.author.split(" ").map((n) => n[0]).join("") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-muted-foreground", children: "Written by" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-medium mt-1", children: post.author })
          ] })
        ] }) })
      ] }),
      recentPosts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px] px-6 mt-24 lg:mt-36 border-t border-border pt-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground text-center mb-12", children: "Recent Insights" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 sm:grid-cols-2", children: recentPosts.map((rPost) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog/$slug", params: {
          slug: rPost.slug
        }, className: "group block border border-border/60 bg-surface/10 p-5 transition-colors hover:border-gold/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] overflow-hidden border border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(rPost.image, {
            quality: 80
          }), alt: rPost.title, className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-102" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-mono text-[9px] uppercase tracking-wider text-gold", children: rPost.author }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-2 font-display text-xl leading-snug group-hover:text-gold transition-colors duration-300", children: rPost.title })
        ] }, rPost.id)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  BlogDetail as component
};

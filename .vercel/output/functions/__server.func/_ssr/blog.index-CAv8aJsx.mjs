import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useContent, i as ikUrl } from "./router-Ds6AiF6t.mjs";
import { R as Reveal, a as RevealText } from "./Reveal-C5_Xn81H.mjs";
import { C as CtaBlock } from "./CtaBlock-RVYus-8g.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function BlogIndex() {
  const {
    content
  } = useContent();
  const {
    blogs
  } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-8 pt-24 lg:pb-12 lg:pt-36", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Insights & Perspectives" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: "Form, force, &" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: "the written word.", delay: 0.3 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-xl text-muted-foreground text-pretty lg:text-lg", children: "Engineering ideas, Vastu frameworks, and building updates written by our partners and designers." }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 lg:py-14 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: blogs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-20 border border-border bg-surface/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-mono uppercase tracking-widest text-xs", children: "No articles published yet." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-2", children: blogs.map((post, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 35
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      margin: "-40px"
    }, transition: {
      duration: 0.8,
      delay: idx * 0.1,
      ease: [0.2, 0.8, 0.2, 1]
    }, className: "group flex flex-col border border-border/80 bg-surface/15 p-6 backdrop-blur transition-all duration-500 hover:border-gold/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog/$slug", params: {
        slug: post.slug
      }, className: "relative block aspect-[16/9] overflow-hidden border border-border/40 bg-background", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(post.image, {
          quality: 80
        }), alt: post.title, className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-103" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.author }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: new Date(post.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-2xl tracking-tight text-foreground transition-colors group-hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/$slug", params: {
        slug: post.slug
      }, children: post.title }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm leading-relaxed text-muted-foreground text-pretty flex-grow", children: post.summary }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 border-t border-border/60 pt-4 flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/$slug", params: {
        slug: post.slug
      }, className: "font-mono text-[10px] uppercase tracking-[0.22em] text-gold group-hover:text-foreground transition-colors", children: "Read Article →" }) })
    ] }, post.id || post.slug)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  BlogIndex as component
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { R as Route, u as useContent, i as ikUrl } from "./router-CKX5Ucfb.mjs";
import { R as Reveal, a as RevealText } from "./MagneticButton-D99vz1yE.mjs";
import { C as CtaBlock } from "./CtaBlock-oB14MLu9.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { u as useScroll, a as useTransform, m as motion } from "../_libs/framer-motion.mjs";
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
function ProjectDetail() {
  const {
    slug
  } = Route.useLoaderData();
  const {
    content
  } = useContent();
  const {
    projects
  } = content;
  const project = projects.find((p) => p.slug === slug) || projects[0];
  const ref = reactExports.useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[idx !== -1 ? (idx + 1) % projects.length : 0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref, className: "relative h-[65vh] min-h-[450px] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { style: {
        y,
        scale
      }, className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
          backgroundImage: `url(${ikUrl(project.image)})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-veil" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-12 lg:px-12 lg:pb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-eyebrow", children: [
          project.category,
          " · ",
          project.status,
          " · ",
          project.year
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-6 text-display-xl text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: project.name }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: [
          "— ",
          project.location
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1600px] gap-16 px-6 lg:grid-cols-12 lg:gap-24 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Overview" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-2xl text-balance lg:text-3xl font-display leading-snug", children: project.description }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { delay: 0.2, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Highlights" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-4 border-t border-border pt-6", children: project.highlights.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-4 border-b border-border pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-gold", children: "+" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: h })
        ] }, h)) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-y border-border bg-surface py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Amenities" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5", children: project.amenities.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.6,
        delay: i * 0.05
      }, className: "group relative overflow-hidden bg-surface p-8 lg:p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
          "0",
          i + 1
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 font-display text-xl", children: a }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" })
      ] }, a)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Location" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: project.location }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-md text-muted-foreground text-pretty", children: "On-site visits are arranged by appointment. Reach out and we'll schedule a private walkthrough." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden border border-border bg-surface", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid-overlay absolute inset-0 opacity-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "float mx-auto grid h-20 w-20 place-items-center rounded-full border border-gold text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 22s8-9 8-14a8 8 0 10-16 0c0 5 8 14 8 14z", stroke: "currentColor", strokeWidth: "1.2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "8", r: "2.5", stroke: "currentColor", strokeWidth: "1.2" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: project.location })
        ] }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-t border-border bg-surface", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/projects/$slug", params: {
      slug: next.slug
    }, className: "group relative block overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid h-[50vh] min-h-[350px] grid-cols-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 px-6 lg:col-span-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "Next project" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 text-display-lg transition-colors duration-500 group-hover:text-gold", children: next.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: [
          next.category,
          " · ",
          next.location
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 hidden h-full lg:col-span-6 lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full transition-transform duration-1000 group-hover:scale-105", style: {
        backgroundImage: `url(${ikUrl(next.image)})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      } }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  ProjectDetail as component
};

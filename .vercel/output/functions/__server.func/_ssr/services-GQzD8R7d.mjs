import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useContent, i as ikUrl } from "./router-CKX5Ucfb.mjs";
import { R as Reveal, a as RevealText } from "./MagneticButton-D99vz1yE.mjs";
import { C as CtaBlock } from "./CtaBlock-oB14MLu9.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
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
function WorkflowSection() {
  const { content } = useContent();
  const { workflow } = content;
  const steps = workflow.steps;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-16 lg:py-24 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12 mb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: workflow.eyebrow }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: workflow.title }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-6 animate-infinite-scroll px-6", children: [...steps, ...steps].map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "group relative w-[280px] sm:w-[325px] flex-shrink-0 overflow-hidden border border-border/80 bg-surface/25 p-6 backdrop-blur transition-colors duration-500 hover:border-gold/40 hover:bg-surface/50 sm:p-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-3xl font-light text-gold/40 transition-colors duration-500 group-hover:text-gold", children: s.num }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100", children: [
                "Step ",
                s.num
              ] })
            ] }),
            s.image && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-6 aspect-[16/10] overflow-hidden border border-border/50 bg-background/25", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: ikUrl(s.image, { quality: 80 }),
                  alt: s.title,
                  className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-8 font-display text-xl tracking-tight text-foreground transition-colors duration-500 group-hover:text-gold", children: s.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs leading-relaxed text-muted-foreground text-pretty transition-colors duration-500 group-hover:text-foreground/90", children: s.description })
          ]
        },
        `${s.num}-${idx}`
      )) })
    ] })
  ] });
}
function ServicesPage() {
  const {
    content
  } = useContent();
  const {
    services,
    servicesPage
  } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-12 pt-32 lg:pb-16 lg:pt-44", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: servicesPage.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 max-w-5xl text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: servicesPage.titleFirst }),
          " ",
          servicesPage.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: servicesPage.titleItalic, delay: 0.3 }) })
        ] }),
        servicesPage.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-xl text-muted-foreground text-pretty lg:text-lg", children: servicesPage.description }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3", children: services.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 30
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: false,
      margin: "-40px"
    }, transition: {
      duration: 0.7,
      delay: i % 3 * 0.1
    }, className: "group relative overflow-hidden bg-background p-10 transition-colors hover:bg-surface lg:p-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-blue-500", children: [
        "0",
        i + 1
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-8 font-display text-2xl lg:text-3xl", children: s.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground text-pretty", children: s.body }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:text-gold group-hover:opacity-100", children: [
        "Enquire",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "→" })
      ] })
    ] }, s.name)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WorkflowSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  ServicesPage as component
};

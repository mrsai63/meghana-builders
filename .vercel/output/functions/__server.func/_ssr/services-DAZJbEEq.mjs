import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useContent, i as ikUrl } from "./router-Ds6AiF6t.mjs";
import { R as Reveal, a as RevealText, S as StaggerContainer, b as StaggerItem } from "./Reveal-C5_Xn81H.mjs";
import { C as CtaBlock } from "./CtaBlock-RVYus-8g.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { m as motion, A as AnimatePresence, u as useMotionValue, a as useTransform } from "../_libs/framer-motion.mjs";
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
function WorkflowSection() {
  const { content } = useContent();
  const { workflow } = content;
  const steps = workflow.steps;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-10 lg:py-14 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12 mb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: workflow.eyebrow }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: workflow.title }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StaggerContainer, { className: "flex gap-6 animate-infinite-scroll px-6", children: [...steps, ...steps].map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        StaggerItem,
        {
          direction: "up",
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
                  className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
const SERVICE_ICONS = [
  // Specialized Construction
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "7", width: "20", height: "14", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "12", x2: "12", y2: "17" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "9.5", y1: "14.5", x2: "14.5", y2: "14.5" })
  ] }, "1"),
  // Government Projects
  /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" }) }, "2"),
  // Civil Engineering
  /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12h20M12 2v20M17 7l-5 5-5-5M7 17l5-5 5 5" }) }, "3"),
  // Renovation & Interiors
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 20h9" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" })
  ] }, "4"),
  // Architectural Design
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "9 22 9 12 15 12 15 22" })
  ] }, "5"),
  // Structural Engineering
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "2 17 12 22 22 17" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "2 12 12 17 22 12" })
  ] }, "6"),
  // Project Management
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "12 6 12 12 16 14" })
  ] }, "7"),
  // Vastu Consultation
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 17l10 5 10-5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12l10 5 10-5" })
  ] }, "8"),
  // Joint Ventures
  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "7", r: "4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
  ] }, "9")
];
const ACCENTS = ["from-blue-500/10 to-transparent", "from-amber-500/10 to-transparent", "from-emerald-500/10 to-transparent", "from-rose-500/10 to-transparent", "from-violet-500/10 to-transparent", "from-cyan-500/10 to-transparent", "from-orange-500/10 to-transparent", "from-teal-500/10 to-transparent", "from-indigo-500/10 to-transparent"];
const ICON_COLORS = ["text-blue-400", "text-amber-400", "text-emerald-400", "text-rose-400", "text-violet-400", "text-cyan-400", "text-orange-400", "text-teal-400", "text-indigo-400"];
function TiltCard({
  children,
  className = ""
}) {
  const ref = reactExports.useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [6, -6]);
  const rotateY = useTransform(x, [-60, 60], [-6, 6]);
  function onMouseMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ref, onMouseMove, onMouseLeave, style: {
    rotateX,
    rotateY,
    transformStyle: "preserve-3d"
  }, className, children });
}
function ServiceCard({
  service,
  index,
  isActive,
  onClick,
  onMouseEnter,
  onMouseLeave
}) {
  const accent = ACCENTS[index % ACCENTS.length];
  const iconColor = ICON_COLORS[index % ICON_COLORS.length];
  const icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
    opacity: 0,
    y: 28
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: false,
    margin: "-30px"
  }, transition: {
    duration: 0.38,
    delay: index % 3 * 0.07,
    ease: [0.22, 1, 0.36, 1]
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TiltCard, { className: "h-full perspective-1000", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { type: "button", onClick, onMouseEnter, onMouseLeave, animate: {
    borderColor: isActive ? "oklch(0.78 0.13 78)" : "transparent"
  }, transition: {
    duration: 0.25
  }, className: `group relative w-full text-left overflow-hidden border border-border bg-background transition-all duration-300 hover:border-border/60 focus:outline-none ${isActive ? "!border-gold" : ""}`, style: {
    transformStyle: "preserve-3d"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute top-0 left-0 right-0 h-[2px] bg-gold", initial: {
      scaleX: 0
    }, animate: {
      scaleX: isActive ? 1 : 0
    }, transition: {
      duration: 0.35
    }, style: {
      originX: 0
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-8 lg:p-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] tracking-[0.25em] text-muted-foreground/50", children: String(index + 1).padStart(2, "0") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${iconColor}`, children: icon })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl lg:text-2xl tracking-tight text-foreground group-hover:text-foreground transition-colors", children: service.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        height: 0
      }, animate: {
        opacity: 1,
        height: "auto"
      }, exit: {
        opacity: 0,
        height: 0
      }, transition: {
        duration: 0.32,
        ease: [0.22, 1, 0.36, 1]
      }, className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm leading-relaxed text-muted-foreground text-pretty", children: service.body }) }) }),
      !isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs text-muted-foreground/60 line-clamp-1", children: service.body }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { animate: {
          x: isActive ? 0 : -4,
          opacity: isActive ? 1 : 0
        }, className: "flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "hover:underline", children: "Enquire now" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "→" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
          rotate: isActive ? 45 : 0
        }, transition: {
          duration: 0.25
        }, className: "flex h-8 w-8 items-center justify-center border border-border text-muted-foreground group-hover:border-gold group-hover:text-gold transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 5v14M5 12h14", strokeLinecap: "round" }) }) })
      ] })
    ] })
  ] }) }) });
}
function ServicesPage() {
  const {
    content
  } = useContent();
  const {
    services,
    servicesPage,
    whyUs
  } = content;
  const [activeIdx, setActiveIdx] = reactExports.useState(null);
  const toggle = (i) => setActiveIdx((prev) => prev === i ? null : i);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[50vh] items-end overflow-hidden border-b border-border pb-10 pt-28 lg:pb-14 lg:pt-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute h-px bg-gold/10", style: {
        width: "140%",
        left: "-20%",
        top: `${15 + i * 18}%`,
        rotate: -8
      }, initial: {
        scaleX: 0
      }, animate: {
        scaleX: 1
      }, transition: {
        duration: 1.4,
        delay: i * 0.15,
        ease: [0.22, 1, 0.36, 1]
      } }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "down", duration: 0.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: servicesPage.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 max-w-5xl text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: servicesPage.titleFirst || "" }),
          " ",
          servicesPage.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: servicesPage.titleItalic, delay: 0.3 }) })
        ] }),
        servicesPage.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.4, duration: 0.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-xl text-muted-foreground text-pretty lg:text-lg", children: servicesPage.description }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.55, duration: 0.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex flex-wrap gap-3", children: (servicesPage.metrics || [{
          n: "9+",
          label: "Specialisations"
        }, {
          n: "50+",
          label: "Projects Delivered"
        }, {
          n: "7+",
          label: "Years of Excellence"
        }]).map(({
          n,
          label
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border border-border/60 bg-surface/30 px-5 py-2.5 backdrop-blur", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-lg text-gold", children: n }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: label })
        ] }, label)) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 lg:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { duration: 0.4, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: "Click a card to explore" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: services.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCard, { service: s, index: i, isActive: activeIdx === i, onClick: () => toggle(i), onMouseEnter: () => setActiveIdx(i), onMouseLeave: () => setActiveIdx(null) }, s.name)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-y border-border/40 bg-surface/30 py-10 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "flex gap-12 whitespace-nowrap", animate: {
      x: ["0%", "-50%"]
    }, transition: {
      duration: 10,
      repeat: Infinity,
      ease: "linear"
    }, children: [...services, ...services].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/50 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-gold/40 inline-block" }),
      s.name
    ] }, i)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 lg:py-14 border-b border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { duration: 0.4, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow mb-8", children: "Why work with us" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: whyUs.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 22
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: false,
        margin: "-20px"
      }, transition: {
        duration: 0.36,
        delay: i * 0.07,
        ease: [0.22, 1, 0.36, 1]
      }, whileHover: {
        y: -4
      }, className: "group border border-border bg-surface/20 p-7 transition-colors hover:bg-surface hover:border-gold/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-blue-500", children: item.num }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-4 font-display text-lg", children: item.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: item.body })
      ] }, item.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WorkflowSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  ServicesPage as component
};

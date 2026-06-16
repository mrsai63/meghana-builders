import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useContent, i as ikUrl } from "./router-CKX5Ucfb.mjs";
import { R as Reveal, a as RevealText } from "./MagneticButton-D99vz1yE.mjs";
import { C as CtaBlock } from "./CtaBlock-oB14MLu9.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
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
function IKImage({
  path,
  transformation,
  lqip = true,
  className = "",
  alt = "",
  ...props
}) {
  const [loaded, setLoaded] = reactExports.useState(false);
  const [currentSrc, setCurrentSrc] = reactExports.useState("");
  reactExports.useEffect(() => {
    const highResUrl = ikUrl(path, transformation);
    if (!lqip) {
      setCurrentSrc(highResUrl);
      setLoaded(true);
      return;
    }
    const lqipUrl = ikUrl(path, { ...transformation, width: 20, blur: 5, quality: 15 });
    setCurrentSrc(lqipUrl);
    setLoaded(false);
    const img = new Image();
    img.src = highResUrl;
    img.onload = () => {
      setCurrentSrc(highResUrl);
      setLoaded(true);
    };
  }, [path, transformation, lqip]);
  const filterStyle = lqip && !loaded ? "blur(10px) scale(1.03)" : "blur(0) scale(1)";
  const transitionStyle = "filter 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: currentSrc,
      alt,
      loading: props.loading || "lazy",
      style: {
        filter: filterStyle,
        transition: transitionStyle,
        ...props.style
      },
      className,
      ...props
    }
  );
}
function CurrentProjectCard({
  name,
  description,
  url,
  image
}) {
  const ref = reactExports.useRef(null);
  const [glow, setGlow] = reactExports.useState({
    x: 50,
    y: 50
  });
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setGlow({
      x: (e.clientX - r.left) / r.width * 100,
      y: (e.clientY - r.top) / r.height * 100
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.a, { href: url, target: "_blank", rel: "noopener noreferrer", ref, onMouseMove: onMove, whileHover: {
    y: -8,
    scale: 1.015,
    transition: {
      duration: 0.3
    }
  }, className: "group relative block overflow-hidden border border-border/80 bg-surface/35 p-5 backdrop-blur-md transition-colors duration-500 hover:border-gold/40 hover:bg-surface/50 sm:p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-16" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 h-0 w-[2px] bg-gold transition-all duration-500 group-hover:h-16" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100", style: {
      background: `radial-gradient(circle 350px at ${glow.x}% ${glow.y}%, oklch(0.78 0.13 78 / 0.18), transparent 60%)`
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/10] overflow-hidden border border-border/50 bg-background/25", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(image, {
        quality: 80
      }), alt: name, className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl tracking-tight transition-colors duration-500 group-hover:text-gold", children: name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5 text-muted-foreground transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs leading-relaxed text-muted-foreground text-pretty transition-colors duration-500 group-hover:text-foreground/90", children: description })
  ] });
}
function BrochureCard({
  name,
  size,
  url,
  image
}) {
  const ref = reactExports.useRef(null);
  const [rotate, setRotate] = reactExports.useState({
    x: 0,
    y: 0
  });
  const onMouseMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const width = r.width;
    const height = r.height;
    const x = (e.clientX - r.left) / width - 0.5;
    const y = (e.clientY - r.top) / height - 0.5;
    setRotate({
      x: -y * 18,
      y: x * 18
    });
  };
  const onMouseLeave = () => {
    setRotate({
      x: 0,
      y: 0
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.a, { href: url, target: "_blank", rel: "noopener noreferrer", ref, onMouseMove, onMouseLeave, animate: {
    rotateX: rotate.x,
    rotateY: rotate.y,
    scale: rotate.x !== 0 || rotate.y !== 0 ? 1.03 : 1
  }, transition: {
    type: "spring",
    stiffness: 300,
    damping: 20
  }, style: {
    transformStyle: "preserve-3d",
    perspective: "1000px"
  }, className: "group relative block aspect-[1/1.414] overflow-hidden border border-border/80 bg-surface/30 p-6 backdrop-blur-md transition-colors duration-500 hover:border-gold/40 hover:bg-surface/50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-tr from-transparent via-gold/[0.04] to-gold/[0.08]", style: {
      transform: "translateZ(20px)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-4 overflow-hidden border border-border/40 bg-background/40 p-5 flex flex-col justify-between", style: {
      transform: "translateZ(45px)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-gold", children: "Meghana Literature" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: size })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative my-4 aspect-[4/3] overflow-hidden border border-border/50 bg-background/25", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(image, {
        quality: 80
      }), alt: name, className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg tracking-tight text-balance leading-snug group-hover:text-gold transition-colors duration-500", children: name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-gold/60", children: "Digital Booklet" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-background/95 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center p-6 text-center", style: {
      transform: "translateZ(65px)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center border border-gold/40 rounded-full bg-gold/10 text-gold mb-4 animate-bounce", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-gold", children: "Download PDF" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-1 font-display text-lg text-foreground px-4", children: name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[10px] text-muted-foreground font-mono", children: size })
    ] })
  ] });
}
const filters = ["All", "Residential", "Commercial", "Government", "Interiors"];
function ProjectsIndex() {
  const {
    content
  } = useContent();
  const {
    projects,
    projectsPage,
    currentProjects,
    flagshipLandmark,
    projectLiterature
  } = content;
  const [active, setActive] = reactExports.useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-12 pt-32 lg:pb-16 lg:pt-44", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-eyebrow", children: [
          projectsPage.eyebrow,
          " — ",
          projects.length,
          " works"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: projectsPage.titleNormal }),
          " ",
          projectsPage.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: projectsPage.titleItalic, delay: 0.2 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex flex-wrap gap-2", children: filters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(f), className: `border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors ${active === f ? "border-blue-600 bg-blue-600 text-white" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"}`, children: f }, f)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layout: true, className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14", children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layout: true, initial: {
      opacity: 0,
      y: 40
    }, animate: {
      opacity: 1,
      y: 0
    }, exit: {
      opacity: 0
    }, transition: {
      duration: 0.6,
      delay: i * 0.05
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/projects/$slug", params: {
      slug: p.slug
    }, className: "group block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IKImage, { path: p.image, transformation: {
        quality: 80
      }, className: "absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110", alt: p.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-4 top-4 flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] backdrop-blur", children: p.status }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-gold", children: p.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-2xl lg:text-3xl", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: p.location })
      ] })
    ] }) }) }, p.slug)) }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-t border-border/60 py-16 lg:py-24 bg-surface/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto lg:max-w-none mb-16 text-center lg:text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: currentProjects.eyebrow }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 text-display-md text-balance", children: [
            currentProjects.titleNormal,
            " ",
            currentProjects.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: currentProjects.titleItalic })
          ] }),
          currentProjects.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground text-pretty max-w-xl mx-auto lg:mx-0", children: currentProjects.description }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-5xl gap-8 md:grid-cols-2", children: currentProjects.items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(CurrentProjectCard, { name: item.name, description: item.description, url: item.url, image: item.image }, idx)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-t border-border bg-surface/30 py-16 lg:py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-10 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: flagshipLandmark.eyebrow }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 font-display text-4xl lg:text-5xl tracking-tight leading-tight", children: [
            flagshipLandmark.titleNormal,
            " ",
            flagshipLandmark.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: flagshipLandmark.titleItalic })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm leading-relaxed text-muted-foreground text-pretty", children: flagshipLandmark.description }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 sm:grid-cols-3 border-t border-border pt-8", children: flagshipLandmark.metrics.map((metric, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground", children: metric.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-display text-2xl text-gold", children: metric.value })
          ] }, idx)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/25 z-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(flagshipLandmark.image, {
            quality: 85
          }), alt: "Meghana Towers Architectural Design", className: "h-full w-full object-cover transition-transform duration-1000 hover:scale-105" })
        ] }) }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-t border-border/60 py-16 lg:py-24 bg-surface/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto lg:max-w-none mb-16 text-center lg:text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: projectLiterature.eyebrow }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 text-display-md text-balance", children: [
            projectLiterature.titleNormal,
            " ",
            projectLiterature.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: projectLiterature.titleItalic })
          ] }),
          projectLiterature.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground text-pretty max-w-xl mx-auto lg:mx-0", children: projectLiterature.description }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3", children: projectLiterature.brochures.map((brochure, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(BrochureCard, { name: brochure.name, size: brochure.size, url: brochure.url, image: brochure.image }, idx)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  ProjectsIndex as component
};

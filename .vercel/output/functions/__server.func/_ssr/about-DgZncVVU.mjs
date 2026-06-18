import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { u as useContent, i as ikUrl } from "./router-Ds6AiF6t.mjs";
import { R as Reveal, a as RevealText } from "./Reveal-C5_Xn81H.mjs";
import { C as CtaBlock } from "./CtaBlock-RVYus-8g.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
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
function getPhilosophyIcon(num) {
  switch (num) {
    case "01":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5 text-gold", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "1.2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" }) });
    case "02":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5 text-gold", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "1.2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" }) });
    case "03":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5 text-gold", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "1.2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" }) });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5 text-gold", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "1.2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3.75 3.75v16.5h16.5V3.75H3.75zm1.5 1.5h6.75v6.75H5.25V5.25zm0 13.5v-5.25h6.75v5.25H5.25zm13.5 0h-5.25v-5.25h5.25v5.25zm0-6.75h-5.25V5.25h5.25v6.75z" }) });
  }
}
function PhilosophyCard({ p, cardVariants }) {
  const ref = reactExports.useRef(null);
  const [glow, setGlow] = reactExports.useState({ x: 50, y: 50 });
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setGlow({
      x: (e.clientX - r.left) / r.width * 100,
      y: (e.clientY - r.top) / r.height * 100
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref,
      onMouseMove: onMove,
      variants: cardVariants,
      whileHover: { y: -8, scale: 1.015, transition: { duration: 0.3 } },
      className: "group relative overflow-hidden border border-border/80 bg-surface/35 p-4 backdrop-blur-md transition-colors duration-500 hover:border-gold/40 hover:bg-surface/50 sm:p-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 h-0 w-[2px] bg-gold transition-all duration-500 group-hover:h-12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
            style: {
              background: `radial-gradient(circle 220px at ${glow.x}% ${glow.y}%, oklch(0.78 0.13 78 / 0.18), transparent 60%)`
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center border border-border bg-background transition-colors duration-500 group-hover:border-gold/30", children: getPhilosophyIcon(p.num) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-blue-500/60 transition-colors duration-500 group-hover:text-blue-400", children: p.num })
        ] }),
        p.image && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-5 aspect-[16/9] overflow-hidden border border-border/50 bg-background/25", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: ikUrl(p.image, { quality: 80 }),
              alt: p.title,
              className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-60" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 font-display text-lg tracking-tight transition-colors duration-500 group-hover:text-gold", children: p.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[11px] leading-relaxed text-muted-foreground text-pretty transition-colors duration-500 group-hover:text-foreground/90", children: p.description })
      ]
    }
  );
}
function PhilosophySection() {
  const { content } = useContent();
  const { philosophy } = content.about;
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-10 lg:py-14 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto lg:max-w-none lg:px-4 mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: philosophy.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: philosophy.title }) }),
        philosophy.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground text-pretty max-w-xl", children: philosophy.description }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: containerVariants,
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: false, margin: "-40px" },
          className: "mx-auto grid max-w-6xl gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4",
          children: philosophy.items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PhilosophyCard, { p, cardVariants }, p.num))
        }
      )
    ] })
  ] });
}
const AUTO_SCROLL_MS = 3e3;
function TimelineSection() {
  const { content } = useContent();
  const { timeline } = content.about;
  const milestones = timeline.milestones;
  const [activeIdx, setActiveIdx] = reactExports.useState(0);
  const [isPaused, setIsPaused] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const startTimeRef = reactExports.useRef(Date.now());
  const goTo = reactExports.useCallback((idx) => {
    setActiveIdx(idx);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, []);
  const goNext = reactExports.useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % milestones.length);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, [milestones.length]);
  reactExports.useEffect(() => {
    if (isPaused || milestones.length <= 1) return;
    const id = setInterval(goNext, AUTO_SCROLL_MS);
    return () => clearInterval(id);
  }, [isPaused, milestones.length, goNext]);
  reactExports.useEffect(() => {
    if (isPaused) return;
    setProgress(0);
    startTimeRef.current = Date.now();
    const id = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      setProgress(Math.min(elapsed / AUTO_SCROLL_MS * 100, 100));
    }, 50);
    return () => clearInterval(id);
  }, [isPaused, activeIdx]);
  const activeMilestone = milestones[activeIdx] || milestones[0];
  if (!activeMilestone) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-10 lg:py-14 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-10 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl mx-auto mb-16 lg:mb-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow justify-center", children: timeline.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: timeline.title }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-3xl mb-16 px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[23px] left-0 right-0 h-px bg-border z-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-between z-10", children: milestones.map((m, idx) => {
          const isActive = idx === activeIdx;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => goTo(idx),
              className: "group relative flex flex-col items-center focus:outline-none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex h-12 w-12 items-center justify-center rounded-full border bg-background transition-all duration-500 ${isActive ? "border-gold shadow-[0_0_15px_oklch(0.78_0.13_78_/_0.4)]" : "border-border hover:border-gold/60"}`, children: isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    layoutId: "activeTimelineBullet",
                    className: "h-3 w-3 bg-gold rounded-full",
                    transition: { type: "spring", stiffness: 300, damping: 30 }
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-1.5 bg-muted-foreground group-hover:bg-gold rounded-full transition-colors" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `mt-4 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${isActive ? "text-gold font-medium" : "text-muted-foreground group-hover:text-foreground"}`, children: m.year })
              ]
            },
            m.year + idx
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative mx-auto max-w-5xl min-h-[380px]",
          onMouseEnter: () => setIsPaused(true),
          onMouseLeave: () => {
            setIsPaused(false);
            setProgress(0);
            startTimeRef.current = Date.now();
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-[2px] bg-border/30 z-20 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full bg-gold transition-none",
                style: { width: `${progress}%` }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: 40 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: -40 },
                transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
                className: "grid gap-12 border border-border/80 bg-surface/15 p-8 backdrop-blur lg:grid-cols-12 lg:gap-20 lg:p-12",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-6 flex flex-col justify-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-4xl font-light text-gold", children: activeMilestone.year }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-2xl lg:text-3xl tracking-tight text-foreground", children: activeMilestone.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm leading-relaxed text-muted-foreground text-pretty", children: activeMilestone.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          disabled: activeIdx === 0,
                          onClick: () => goTo(activeIdx - 1),
                          className: "flex h-10 w-10 items-center justify-center border border-border text-muted-foreground hover:border-gold hover:text-gold disabled:opacity-30 disabled:pointer-events-none transition-colors",
                          children: "←"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          disabled: activeIdx === milestones.length - 1,
                          onClick: () => goTo(activeIdx + 1),
                          className: "flex h-10 w-10 items-center justify-center border border-border text-muted-foreground hover:border-gold hover:text-gold disabled:opacity-30 disabled:pointer-events-none transition-colors",
                          children: "→"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 ml-2", children: milestones.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          onClick: () => goTo(i),
                          className: `h-1.5 rounded-full transition-all duration-300 ${i === activeIdx ? "w-5 bg-gold" : "w-1.5 bg-border hover:bg-muted-foreground"}`
                        },
                        i
                      )) }),
                      isPaused && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50", children: "Paused" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/10] overflow-hidden border border-border/50 bg-background/25", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: ikUrl(activeMilestone.image, { quality: 80 }),
                        alt: activeMilestone.title,
                        className: "h-full w-full object-cover transition-all duration-700 hover:scale-105"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" })
                  ] }) })
                ]
              },
              activeIdx
            ) })
          ]
        }
      )
    ] })
  ] });
}
function AboutChairmanSection() {
  const { content } = useContent();
  const { aboutChairman } = content.about;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-10 lg:py-14 border-t border-border/60 bg-surface/10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "left", duration: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden border border-border/80 bg-surface/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: ikUrl(aboutChairman.image, { quality: 85 }),
              alt: `${aboutChairman.name} — ${aboutChairman.role}`,
              className: "h-full w-full object-cover transition-all duration-750 hover:scale-103"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 text-center lg:text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl text-foreground", children: aboutChairman.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-blue-500 mt-2", children: aboutChairman.role })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7 flex flex-col justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "right", duration: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: aboutChairman.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: `"${aboutChairman.title}"`, duration: 1.2 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-6 text-base text-muted-foreground lg:text-lg", children: aboutChairman.paragraphs.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "right", delay: 0.1 + idx * 0.08, duration: 0.9, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-pretty", children: p }) }, idx)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 sm:grid-cols-3 border-t border-border pt-8", children: aboutChairman.values.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.3 + i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg text-blue-500", children: v.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs leading-relaxed text-muted-foreground", children: v.desc })
        ] }) }, v.title)) })
      ] })
    ] }) })
  ] });
}
function LeadershipSection() {
  const { content } = useContent();
  const { leaders } = content;
  if (!leaders || leaders.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-12 lg:py-16 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-15 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mb-16 lg:mb-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: "The Leadership" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: "Obsessives behind the structures." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground text-pretty max-w-xl", children: "Our studio combines structural rigor with aesthetic innovation, led by builders committed to creating legacy landmarks." }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3", children: leaders.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 40, scale: 0.95 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: false, margin: "-40px" },
          transition: { duration: 0.8, delay: i * 0.1, ease: [0.215, 0.61, 0.355, 1] },
          className: "group relative border border-border/80 bg-surface/20 p-5 backdrop-blur hover:border-gold/30 transition-all duration-500",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: ikUrl(l.image, { quality: 80 }),
                  alt: l.name,
                  className: "h-full w-full object-cover transition-all duration-700 ease-[0.7, 0, 0.2, 1] group-hover:scale-105"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-gold", children: l.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-gold", children: l.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs leading-relaxed text-muted-foreground text-pretty", children: l.bio })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-4 bottom-4 h-1 w-1 bg-border group-hover:bg-gold rounded-full transition-colors duration-500" })
          ]
        },
        l.name
      )) })
    ] })
  ] });
}
function AboutPage() {
  const {
    content
  } = useContent();
  const {
    about
  } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-8 pt-24 lg:pb-12 lg:pt-36", children: [
      about.imageBanner && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 z-0", style: {
        backgroundImage: `url(${ikUrl(about.imageBanner)})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/55" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-veil" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30 z-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "down", duration: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: about.headerEyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: about.headerTitle || "", duration: 1.1 }),
          about.headerSubtitle && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: about.headerSubtitle, delay: 0.3, duration: 1.1 }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 lg:py-14 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "left", duration: 0.9, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: about.narrativeEyebrow }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: about.narrativeTitle || "", duration: 1.1 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 text-base text-muted-foreground lg:text-lg", children: (about.body || []).map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "left", delay: idx * 0.08, duration: 0.8, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-pretty", children: p }) }, idx)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { direction: "right", delay: 0.2, duration: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden border border-border/80 bg-surface/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ikUrl(about.image, {
          quality: 85
        }), alt: "Meghana Builders Architectural Detailing", className: "h-full w-full object-cover transition-transform duration-1000 hover:scale-105" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" })
      ] }) }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AboutChairmanSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PhilosophySection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TimelineSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadershipSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  AboutPage as component
};

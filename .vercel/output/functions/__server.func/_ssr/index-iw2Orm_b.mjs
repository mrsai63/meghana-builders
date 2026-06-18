import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { u as useContent, i as ikUrl } from "./router-Ds6AiF6t.mjs";
import { C as CtaBlock, M as MagneticButton } from "./CtaBlock-RVYus-8g.mjs";
import { R as Reveal, a as RevealText, S as StaggerContainer, b as StaggerItem } from "./Reveal-C5_Xn81H.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import "../_libs/firebase.mjs";
import "../_libs/firebase__database.mjs";
import { b as useScroll, a as useTransform, m as motion, c as useInView } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/lenis.mjs";
import "../_libs/gsap.mjs";
import "../_libs/firebase__app.mjs";
import "../_libs/firebase__component.mjs";
import "../_libs/firebase__util.mjs";
import "../_libs/firebase__logger.mjs";
import "../_libs/idb.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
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
function highlightTitleText(line) {
  const lowerLine = line.toLowerCase();
  const yellowQuery = "builds your dreams";
  const yellowQueryAlt = "builds your dream";
  let yellowIndex = lowerLine.indexOf(yellowQuery);
  let yellowLen = yellowQuery.length;
  if (yellowIndex === -1) {
    yellowIndex = lowerLine.indexOf(yellowQueryAlt);
    yellowLen = yellowQueryAlt.length;
  }
  const blueQuery = "meghana builders";
  const blueQueryAlt = "meghana";
  let blueIndex = lowerLine.indexOf(blueQuery);
  let blueLen = blueQuery.length;
  if (blueIndex === -1) {
    blueIndex = lowerLine.indexOf(blueQueryAlt);
    blueLen = blueQueryAlt.length;
  }
  if (blueIndex !== -1 && yellowIndex !== -1) {
    if (blueIndex < yellowIndex) {
      const prefix = line.slice(0, blueIndex);
      const blueText = line.slice(blueIndex, blueIndex + blueLen);
      const middleText = line.slice(blueIndex + blueLen, yellowIndex);
      const yellowText = line.slice(yellowIndex, yellowIndex + yellowLen);
      const suffix = line.slice(yellowIndex + yellowLen);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        prefix,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-500", children: blueText }),
        middleText,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: yellowText }),
        suffix
      ] });
    } else {
      const prefix = line.slice(0, yellowIndex);
      const yellowText = line.slice(yellowIndex, yellowIndex + yellowLen);
      const middleText = line.slice(yellowIndex + yellowLen, blueIndex);
      const blueText = line.slice(blueIndex, blueIndex + blueLen);
      const suffix = line.slice(blueIndex + blueLen);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        prefix,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: yellowText }),
        middleText,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-500", children: blueText }),
        suffix
      ] });
    }
  }
  if (blueIndex !== -1) {
    const prefix = line.slice(0, blueIndex);
    const blueText = line.slice(blueIndex, blueIndex + blueLen);
    const suffix = line.slice(blueIndex + blueLen);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      prefix,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-500", children: blueText }),
      suffix
    ] });
  }
  if (yellowIndex !== -1) {
    const prefix = line.slice(0, yellowIndex);
    const yellowText = line.slice(yellowIndex, yellowIndex + yellowLen);
    const suffix = line.slice(yellowIndex + yellowLen);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      prefix,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: yellowText }),
      suffix
    ] });
  }
  if (line.includes("Landmarks")) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: line });
  }
  if (line.includes("Sculpt")) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: line });
  }
  return line;
}
function Hero() {
  const { content } = useContent();
  const { hero, company } = content;
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const imgRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onMove = (e) => {
      if (!imgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y2 = (e.clientY / window.innerHeight - 0.5) * 20;
      imgRef.current.style.transform = `translate3d(${x}px, ${y2}px, 0) scale(1.08)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  const getYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };
  const ytId = hero.videoUrl ? getYouTubeId(hero.videoUrl) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref, className: "relative h-[100svh] min-h-[680px] w-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "absolute inset-0", style: { y, scale }, children: [
      hero.backgroundType === "video" && hero.videoUrl ? ytId ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "iframe",
        {
          ref: imgRef,
          src: `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1`,
          className: "absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700 ease-out will-change-transform",
          style: {
            transform: "scale(1.35)",
            border: "none",
            width: "100%",
            height: "100%",
            opacity: (hero.videoOpacity ?? 100) / 100
          },
          allow: "autoplay; encrypted-media"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "video",
        {
          ref: imgRef,
          src: hero.videoUrl,
          autoPlay: true,
          loop: true,
          muted: true,
          playsInline: true,
          className: "absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform",
          style: {
            transform: "scale(1.08)",
            opacity: (hero.videoOpacity ?? 100) / 100
          }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: imgRef,
          className: "absolute inset-0 transition-transform duration-700 ease-out will-change-transform",
          style: {
            backgroundImage: `url(${ikUrl(hero.image)})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: (hero.videoOpacity ?? 100) / 100
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-veil" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background", style: { opacity: (hero.overlayOpacity ?? 30) / 100 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-20" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "noise-overlay absolute inset-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "light-beam" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.9, duration: 0.85, ease: [0.215, 0.61, 0.355, 1] },
        className: "absolute inset-x-0 top-0 z-10 mx-auto flex max-w-[1600px] items-center justify-between px-6 pt-28 text-eyebrow lg:px-12",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: hero.eyebrow }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden lg:inline", children: company.city })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        style: { y: textY, opacity },
        className: "absolute inset-0 z-10 mx-auto flex max-w-[1600px] flex-col justify-end px-6 pb-24 lg:px-12 lg:pb-32",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-display-xl text-balance", children: hero.titleLines.map((line, i) => {
            const hasMeghana = line.toUpperCase().includes("MEGHANA");
            const hasDreams = line.toUpperCase().includes("BUILDS YOUR DREAMS") || line.toUpperCase().includes("BUILDS YOUR DREAM");
            if (hasMeghana && hasDreams) {
              const lowerLine = line.toLowerCase();
              const dreamsQuery = lowerLine.includes("builds your dreams") ? "builds your dreams" : "builds your dream";
              const idx = lowerLine.indexOf(dreamsQuery);
              const meghanaText = line.slice(0, idx).trim();
              const dreamsText = line.slice(idx).trim();
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 md:gap-4 my-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.span,
                  {
                    className: "block text-blue-500",
                    initial: { y: "110%" },
                    animate: { y: "0%" },
                    transition: { duration: 1.1, delay: 0.4 + i * 0.12, ease: [0.7, 0, 0.2, 1] },
                    children: meghanaText
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.span,
                  {
                    className: "block text-white",
                    style: { fontSize: "clamp(1.35rem, 4.2vw, 4.8rem)", lineHeight: "1.1", letterSpacing: "-0.025em" },
                    initial: { y: "110%" },
                    animate: { y: "0%" },
                    transition: { duration: 1.1, delay: 0.4 + (i + 1) * 0.12, ease: [0.7, 0, 0.2, 1] },
                    children: dreamsText
                  }
                ) })
              ] }, i);
            }
            const isDreams = hasDreams;
            return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                className: "block",
                style: isDreams ? { fontSize: "clamp(1.35rem, 4.2vw, 4.8rem)", lineHeight: "1.1", letterSpacing: "-0.025em" } : void 0,
                initial: { y: "110%" },
                animate: { y: "0%" },
                transition: { duration: 1.1, delay: 0.4 + i * 0.12, ease: [0.7, 0, 0.2, 1] },
                children: highlightTitleText(line)
              }
            ) }, i);
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { y: "100%", opacity: 0 },
                animate: { y: 0, opacity: 1 },
                transition: { delay: 1.1, duration: 0.85, ease: [0.215, 0.61, 0.355, 1] },
                className: "max-w-md text-base text-white text-pretty",
                children: hero.subtitle
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 15 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 1.3, duration: 0.85, ease: [0.215, 0.61, 0.355, 1] },
                className: "flex flex-wrap items-center gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { to: hero.primaryCta.to, children: hero.primaryCta.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { to: hero.secondaryCta.to, variant: "ghost", children: hero.secondaryCta.label })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 2, duration: 1 },
        className: "absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-eyebrow",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Scroll" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-px bg-gradient-to-b from-gold to-transparent" })
        ] })
      }
    )
  ] });
}
function CountUp({ to, decimals = 0, duration = 2e3 }) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [val, setVal] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const e = 1 - Math.pow(1 - t, 3);
      setVal(to * e);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref, children: val.toFixed(decimals) });
}
function StatsStrip() {
  const { content } = useContent();
  const { stats } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative border-y border-border bg-surface py-10 lg:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid-overlay absolute inset-0 opacity-30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto grid max-w-[1600px] grid-cols-2 gap-12 px-6 lg:grid-cols-4 lg:px-12", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-border pl-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-5xl text-gold lg:text-7xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { to: s.value, decimals: s.value % 1 ? 1 : 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: s.suffix })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: s.label })
    ] }) }, s.label)) })
  ] });
}
function AboutSection() {
  const { content } = useContent();
  const { about } = content;
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 80]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref, className: "relative overflow-hidden py-10 lg:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1600px] gap-16 px-6 lg:grid-cols-12 lg:gap-24 lg:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0",
            style: {
              y: imgY,
              scale: imgScale,
              backgroundImage: `url(${ikUrl(about.image, { quality: 80 })})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/10" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: [
        "— ",
        about.studioLocation || "Begumpet Studio, Hyderabad"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: about.eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-lg text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: about.title }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 space-y-6 text-base text-muted-foreground lg:text-lg", children: about.body.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.15 + i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-pretty max-w-xl", children: p }) }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StaggerContainer, { className: "mt-16 grid gap-10 sm:grid-cols-2", children: about.pillars.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StaggerItem, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-gold pt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-[0.22em] text-gold", children: p.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-foreground/90 text-pretty", children: p.body })
      ] }) }, p.title)) })
    ] })
  ] }) });
}
function Typewriter({ text }) {
  const ref = reactExports.useRef(null);
  const [shown, setShown] = reactExports.useState(0);
  const [started, setStarted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStarted(true);
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  reactExports.useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      setShown((s) => {
        if (s >= text.length) {
          clearInterval(id);
          return s;
        }
        return s + 1;
      });
    }, 18);
    return () => clearInterval(id);
  }, [started, text.length]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    text.slice(0, shown),
    shown < text.length && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "blink-caret text-gold", children: "▍" })
  ] });
}
function ChairmanSection() {
  const { content } = useContent();
  const { chairman } = content;
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref, className: "relative overflow-hidden border-y border-border bg-surface py-10 lg:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "pointer-events-none absolute inset-0 h-full w-full opacity-20", preserveAspectRatio: "none", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.path,
        {
          d: "M 0 100 Q 400 50 800 200 T 1600 150",
          stroke: "oklch(0.78 0.13 78)",
          strokeWidth: "1",
          fill: "none",
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true },
          transition: { duration: 3, ease: "easeInOut" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.path,
        {
          d: "M 0 400 L 1600 350",
          stroke: "oklch(0.78 0.13 78)",
          strokeWidth: "0.5",
          fill: "none",
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true },
          transition: { duration: 2.5, delay: 0.5 }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1600px] gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: chairman.eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "mt-10 text-display-md text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: '"' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typewriter, { text: chairman.quote }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: '"' })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-50px" },
            transition: { duration: 1, delay: 0.6 },
            className: "mt-10 max-w-xl text-base text-muted-foreground lg:text-lg text-pretty",
            children: chairman.message
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { delay: 0.8 },
            className: "mt-10 flex items-center gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-12 bg-gold" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl", children: chairman.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: chairman.title })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          style: { y },
          className: "relative aspect-[4/5] overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scale: 1.2, opacity: 0 },
                whileInView: { scale: 1, opacity: 1 },
                viewport: { once: true, margin: "-100px" },
                transition: { duration: 1.6, ease: [0.7, 0, 0.2, 1] },
                className: "absolute inset-0",
                style: {
                  backgroundImage: `url(${ikUrl(chairman.image, { quality: 80 })})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center top"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" })
          ]
        }
      ) })
    ] })
  ] });
}
function ProjectRow({ project, index }) {
  const ref = reactExports.useRef(null);
  const [pos, setPos] = reactExports.useState({ x: 0, y: 0, show: false });
  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, show: true });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      ref,
      to: "/projects/$slug",
      params: { slug: project.slug },
      onMouseMove: onMove,
      onMouseLeave: () => setPos((p) => ({ ...p, show: false })),
      onMouseEnter: () => setPos((p) => ({ ...p, show: true })),
      className: "group relative block border-t border-border last:border-b",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: false, margin: "-80px" },
            transition: { duration: 0.6, delay: index * 0.05 },
            className: "grid grid-cols-12 items-center gap-4 py-10 lg:py-14",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-1 font-mono text-xs text-muted-foreground", children: [
                "0",
                index + 1
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-7 lg:col-span-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl transition-colors duration-500 group-hover:text-gold lg:text-5xl", children: project.name }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 hidden font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground lg:block", children: project.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3 lg:col-span-2 text-right font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: project.location.split(",")[0] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 text-right font-mono text-[11px] uppercase tracking-[0.22em] text-gold", children: project.status === "Ongoing" ? "●" : project.status === "Upcoming" ? "○" : "✓" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute z-20 hidden h-72 w-96 overflow-hidden transition-opacity duration-300 lg:block",
            style: {
              left: pos.x,
              top: pos.y,
              transform: "translate(-50%, -50%)",
              opacity: pos.show ? 1 : 0
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full w-full transition-transform duration-700",
                style: {
                  backgroundImage: `url(${ikUrl(project.image)})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: pos.show ? "scale(1.06)" : "scale(1)"
                }
              }
            )
          }
        )
      ]
    }
  );
}
function ProjectsShowcase({ heading = true }) {
  const { content } = useContent();
  const { projects, projectsShowcase } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-10 lg:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
    heading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-20 flex flex-col gap-10 lg:mb-28 lg:flex-row lg:items-end lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: projectsShowcase.eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 text-display-lg text-balance", children: [
          projectsShowcase.titleNormal,
          " ",
          projectsShowcase.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: projectsShowcase.titleItalic })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/projects",
          className: "font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-gold",
          children: projectsShowcase.linkText
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border lg:border-t-0", children: projects.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectRow, { project: p, index: i }, p.slug)) })
  ] }) });
}
function WhyCard({ item }) {
  const ref = reactExports.useRef(null);
  const [glow, setGlow] = reactExports.useState({ x: 50, y: 50 });
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setGlow({ x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StaggerItem, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      onMouseMove: onMove,
      className: "group relative overflow-hidden border border-border bg-surface p-8 lg:p-10 transition-colors duration-500 hover:border-gold/30 hover:bg-surface-elevated/40",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
            style: {
              background: `radial-gradient(circle 300px at ${glow.x}% ${glow.y}%, oklch(0.78 0.13 78 / 0.18), transparent 60%)`
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-blue-500", children: item.num }),
        item.image && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-6 aspect-[16/10] overflow-hidden border border-border/50 bg-background/25", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.image,
              alt: item.title,
              className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 font-display text-2xl lg:text-3xl", children: item.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground text-pretty", children: item.body }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 h-px w-full origin-left scale-x-0 bg-blue-500 transition-transform duration-700 group-hover:scale-x-100" })
      ]
    }
  ) });
}
function WhyUs() {
  const { content } = useContent();
  const { whyUs, whyUsPage } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-10 lg:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-radial-gold opacity-50 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: whyUsPage.eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 max-w-3xl text-display-lg text-balance", children: [
          whyUsPage.titleNormal,
          " ",
          whyUsPage.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: whyUsPage.titleItalic })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StaggerContainer, { className: "mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: whyUs.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(WhyCard, { item }, item.num)) })
    ] })
  ] });
}
function TestimonialsMarquee() {
  const { content } = useContent();
  const { testimonials, testimonialsPage } = content;
  const loop = [...testimonials, ...testimonials];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-y border-border bg-surface py-8 lg:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 flex items-baseline justify-between px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: testimonialsPage.eyebrow }),
      testimonialsPage.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hidden sm:block", children: testimonialsPage.subtitle })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "marquee-track flex w-max gap-6", children: loop.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "figure",
      {
        className: "w-[440px] shrink-0 border border-border bg-background p-10 lg:w-[560px]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl leading-none text-gold", children: '"' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "mt-2 font-display text-xl leading-snug text-pretty lg:text-2xl", children: t.body }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-8 flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-12 w-12 place-items-center border border-gold font-display text-gold", children: t.name[0] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base", children: t.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground", children: t.role })
            ] })
          ] })
        ]
      },
      i
    )) }) })
  ] });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatsStrip, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AboutSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChairmanSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectsShowcase, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhyUs, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsMarquee, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBlock, {})
  ] });
}
export {
  Index as component
};

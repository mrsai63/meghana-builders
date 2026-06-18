import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useContent, d as database } from "./router-Ds6AiF6t.mjs";
import { R as Reveal, a as RevealText } from "./Reveal-C5_Xn81H.mjs";
import { L } from "../_libs/leaflet.mjs";
import { r as ref, p as push, s as set, b as serverTimestamp } from "../_libs/firebase__database.mjs";
import "../_libs/firebase.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { M as MapContainer, T as TileLayer, a as Marker } from "../_libs/react-leaflet.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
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
import "../_libs/react-leaflet__core.mjs";
function FaqAccordion() {
  const { content } = useContent();
  const { faqs } = content;
  const [openIndex, setOpenIndex] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-10 lg:py-14 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-10 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:grid lg:grid-cols-12 lg:gap-20 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5 mb-16 lg:mb-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: faqs.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md text-balance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: faqs.title }) }),
        faqs.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm text-muted-foreground text-pretty max-w-sm", children: faqs.description }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-7 space-y-4", children: faqs.items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: idx * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/80 bg-surface/10 hover:border-gold/30 transition-colors duration-500", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => setOpenIndex(isOpen ? null : idx),
              className: "flex w-full items-center justify-between p-6 text-left focus:outline-none lg:p-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg tracking-tight text-foreground transition-colors duration-300 hover:text-gold lg:text-xl", children: faq.question }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    animate: { rotate: isOpen ? 45 : 0 },
                    transition: { duration: 0.3, ease: "easeInOut" },
                    className: "ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-gold/80",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 1v10M1 6h10", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }) })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.4, ease: [0.7, 0, 0.2, 1] },
              className: "overflow-hidden",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-6 pt-0 text-sm leading-relaxed text-muted-foreground lg:px-8 lg:pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "border-t border-border/50 pt-4 text-pretty", children: faq.answer }) })
            }
          ) })
        ] }) }, faq.question + idx);
      }) })
    ] })
  ] });
}
function InteractiveMap({ company }) {
  const [isMounted, setIsMounted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setIsMounted(true);
  }, []);
  if (!isMounted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-surface" });
  }
  const customIcon = L.divIcon({
    className: "custom-pin",
    html: `<div class="relative flex items-center justify-center w-8 h-8">
             <span class="absolute inset-0 animate-ping rounded-full bg-gold/40"></span>
             <span class="relative h-4 w-4 rounded-full bg-gold shadow-[0_0_12px_#1b5080]"></span>
           </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 h-full w-full z-0 group-hover:opacity-100 opacity-90 transition-opacity duration-700", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    MapContainer,
    {
      center: [17.4405, 78.4643],
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: false,
      className: "h-full w-full",
      style: { background: "#06121e" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TileLayer,
          {
            url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
            attribution: '© <a href="https://carto.com/">CARTO</a>'
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Marker, { position: [17.4405, 78.4643], icon: customIcon })
      ]
    }
  ) });
}
const PROJECT_TYPES = ["Residential Villa", "Apartment Complex", "Commercial Space", "Interior Design", "Renovation", "Other"];
function FloatingField({
  label,
  name,
  type = "text",
  required = true,
  disabled = false,
  value,
  onChange,
  maxLength
}) {
  const [focused, setFocused] = reactExports.useState(false);
  const hasValue = value.length > 0;
  const isActive = focused || hasValue;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `absolute left-0 transition-all duration-300 pointer-events-none font-mono uppercase tracking-[0.18em] ${isActive ? "top-0 text-[9px] text-gold" : "top-4 text-xs text-muted-foreground"}`, children: [
      label,
      required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 text-gold", children: "*" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, required, disabled, value, maxLength, onChange: (e) => onChange(e.target.value), onFocus: () => setFocused(true), onBlur: () => setFocused(false), className: "w-full border-0 border-b border-border bg-transparent pt-6 pb-2 font-display text-xl text-foreground outline-none transition-all duration-300 disabled:opacity-50 focus:border-gold lg:text-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ${focused ? "w-full" : "w-0"}` }),
    maxLength && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute right-0 bottom-2 font-mono text-[9px] text-muted-foreground/50", children: [
      value.length,
      "/",
      maxLength
    ] })
  ] });
}
function FloatingTextarea({
  label,
  disabled,
  value,
  onChange
}) {
  const [focused, setFocused] = reactExports.useState(false);
  const hasValue = value.length > 0;
  const isActive = focused || hasValue;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `absolute left-0 transition-all duration-300 pointer-events-none font-mono uppercase tracking-[0.18em] ${isActive ? "top-0 text-[9px] text-gold" : "top-4 text-xs text-muted-foreground"}`, children: [
      "Tell us about your project",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 text-gold", children: "*" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, disabled, rows: 4, value, onChange: (e) => onChange(e.target.value), onFocus: () => setFocused(true), onBlur: () => setFocused(false), className: "w-full resize-none border-0 border-b border-border bg-transparent pt-6 pb-2 font-display text-xl text-foreground outline-none transition-all duration-300 disabled:opacity-50 focus:border-gold lg:text-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ${focused ? "w-full" : "w-0"}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute right-0 bottom-2 font-mono text-[9px] text-muted-foreground/50", children: [
      value.length,
      " chars"
    ] })
  ] });
}
function ContactPage() {
  const {
    content
  } = useContent();
  const {
    company,
    contactPage
  } = content;
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: ""
  });
  const [loading, setLoading] = reactExports.useState(false);
  const [sent, setSent] = reactExports.useState(false);
  const formRef = reactExports.useRef(null);
  const setField = (k) => (v) => setForm((f) => ({
    ...f,
    [k]: v
  }));
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const BUSINESS_PHONE = "917096666669";
      const waText = [`📬 *New Enquiry — Meghana Builders Website*`, ``, `*Name:* ${form.name}`, `*Email:* ${form.email}`, `*Phone:* ${form.phone || "Not provided"}`, `*Project Type:* ${form.projectType || "Not specified"}`, ``, `*Message:*`, form.message].join("\n");
      window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(waText)}`, "_blank", "noopener,noreferrer");
      const enquiriesRef = ref(database, "siteContent/enquiries");
      const newRef = push(enquiriesRef);
      await set(newRef, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        projectType: form.projectType,
        message: form.message,
        timestamp: serverTimestamp()
      });
      setSent(true);
      toast.success("Message received — WhatsApp notification sent. We'll be in touch within 24 hours.");
      setForm({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        message: ""
      });
      setTimeout(() => setSent(false), 5e3);
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };
  const progress = [form.name, form.email, form.message].filter(Boolean).length;
  const progressPct = Math.round(progress / 3 * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[42vh] items-end overflow-hidden border-b border-border pb-10 pt-28 lg:pb-14 lg:pt-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: contactPage.cover.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: contactPage.cover.titleNormal || "" }),
          " ",
          contactPage.cover.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: contactPage.cover.titleItalic, delay: 0.2 }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 lg:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1600px] gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 lg:col-span-5", children: [
        [{
          icon: "📍",
          label: "Studio",
          lines: [company.address.line1, company.address.line2],
          href: null
        }, {
          icon: "📞",
          label: "Phone & WhatsApp",
          lines: [company.phone],
          href: `tel:${company.phone}`
        }, {
          icon: "✉️",
          label: "Email",
          lines: [company.email],
          href: `mailto:${company.email}`
        }].map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { whileHover: {
          y: -3
        }, transition: {
          type: "spring",
          stiffness: 400,
          damping: 25
        }, className: "group relative overflow-hidden border border-border bg-surface/40 p-7 backdrop-blur transition-colors hover:bg-surface hover:border-gold/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl leading-none mt-0.5", children: card.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-2", children: card.label }),
              card.lines.map((l) => card.href ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: card.href, className: "block font-display text-lg text-foreground hover:text-gold transition-colors lg:text-xl", children: l }, l) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg lg:text-xl", children: l }, l))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" })
        ] }) }, card.label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border bg-surface/40 p-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-4", children: "Follow Us" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: [{
            label: "Instagram",
            href: "#",
            svg: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M6.5 6.5h11A1.5 1.5 0 0 1 19 8v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16V8A1.5 1.5 0 0 1 6.5 6.5z" })
          }, {
            label: "LinkedIn",
            href: "#",
            svg: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "9", width: "4", height: "12" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "4", cy: "4", r: "2" })
            ] })
          }, {
            label: "YouTube",
            href: "#",
            svg: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22.54 6.42A2.78 2.78 0 0 0 20.6 4.47C18.88 4 12 4 12 4s-6.88 0-8.6.47A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.53C5.12 20 12 20 12 20s6.88 0 8.6-.47a2.78 2.78 0 0 0 1.94-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" })
            ] })
          }].map(({
            label,
            href,
            svg
          }) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, title: label, className: "flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: svg }) }, label)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.4, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "relative overflow-hidden border border-border bg-surface group", style: {
          aspectRatio: "4/3"
        }, whileHover: {
          scale: 1.015
        }, transition: {
          type: "spring",
          stiffness: 200,
          damping: 25
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InteractiveMap, { company }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            y: 16
          }, whileInView: {
            opacity: 1,
            y: 0
          }, transition: {
            duration: 0.5,
            delay: 0.6
          }, className: "absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 border border-border/60 bg-background/70 backdrop-blur-xl px-5 py-4 shadow-2xl sm:right-auto sm:max-w-[340px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/10 text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 22s8-9 8-14a8 8 0 1 0-16 0c0 5 8 14 8 14z" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "8", r: "2.5" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[8px] uppercase tracking-[0.22em] text-gold mb-1", children: "Our Studio" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-relaxed text-foreground/80 truncate", children: company.address.line1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-relaxed text-foreground/80 truncate", children: company.address.line2 })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.line1 + ", " + company.address.line2)}`, target: "_blank", rel: "noopener noreferrer", className: "shrink-0 grid h-9 w-9 place-items-center border border-gold/40 text-gold transition-all duration-300 hover:bg-gold hover:text-background hover:scale-110 hover:shadow-[0_0_14px_oklch(0.78_0.13_78_/_0.3)]", title: "Get Directions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.line1 + ", " + company.address.line2)}`, target: "_blank", rel: "noopener noreferrer", className: "absolute top-3 right-3 z-20 flex items-center gap-1.5 border border-border/50 bg-background/60 backdrop-blur-md px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground transition-all duration-300 hover:text-gold hover:border-gold/40 opacity-0 group-hover:opacity-100", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "10", height: "10", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "15 3 21 3 21 9" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
            ] }),
            "View on Maps"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 h-8 w-px bg-gradient-to-b from-gold/60 to-transparent transition-all duration-500 group-hover:h-14" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 w-8 h-px bg-gradient-to-r from-gold/60 to-transparent transition-all duration-500 group-hover:w-14" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 h-8 w-px bg-gradient-to-t from-gold/60 to-transparent transition-all duration-500 group-hover:h-14" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 w-8 h-px bg-gradient-to-l from-gold/60 to-transparent transition-all duration-500 group-hover:w-14" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: contactPage.enquiryEyebrow }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-5 text-display-md", children: contactPage.enquiryTitle })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 mb-2 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border overflow-hidden relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute left-0 top-0 h-full bg-gold", initial: {
            width: 0
          }, animate: {
            width: `${progressPct}%`
          }, transition: {
            duration: 0.5
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[9px] uppercase tracking-widest text-muted-foreground", children: [
            progressPct,
            "% complete"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { ref: formRef, onSubmit: submit, className: "mt-8 space-y-8", children: [
          [{
            name: "name",
            label: "Your name",
            type: "text",
            required: true
          }, {
            name: "email",
            label: "Email address",
            type: "email",
            required: true
          }, {
            name: "phone",
            label: "Phone (optional)",
            type: "tel",
            required: false
          }].map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
            opacity: 0,
            y: 20
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: false
          }, transition: {
            duration: 0.6,
            delay: i * 0.08
          }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingField, { label: f.label, name: f.name, type: f.type, required: f.required, disabled: loading, value: form[f.name], onChange: setField(f.name) }) }, f.name)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            y: 20
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: false
          }, transition: {
            duration: 0.6,
            delay: 0.28
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-3", children: "Project type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: PROJECT_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: loading, onClick: () => setField("projectType")(form.projectType === t ? "" : t), className: `border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-300 ${form.projectType === t ? "border-gold bg-gold/10 text-gold" : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground"}`, children: t }, t)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
            opacity: 0,
            y: 20
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: false
          }, transition: {
            duration: 0.6,
            delay: 0.36
          }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingTextarea, { label: "Tell us about your project", disabled: loading, value: form.message, onChange: setField("message") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "pt-2", initial: {
            opacity: 0,
            y: 20
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: false
          }, transition: {
            duration: 0.6,
            delay: 0.44
          }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: sent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            scale: 0.95
          }, animate: {
            opacity: 1,
            scale: 1
          }, exit: {
            opacity: 0
          }, className: "flex items-center gap-3 text-gold font-mono text-sm uppercase tracking-widest", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 6L9 17l-5-5", strokeLinecap: "round", strokeLinejoin: "round" }) }),
            "Message sent — we'll reply within 24 hours"
          ] }, "sent") : /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { type: "submit", disabled: loading, whileHover: {
            scale: 1.02
          }, whileTap: {
            scale: 0.98
          }, className: "group relative overflow-hidden border border-foreground bg-transparent px-10 py-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground transition-colors duration-500 hover:text-background disabled:opacity-50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative flex items-center gap-3", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "animate-spin", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 1 1-6.219-8.56", strokeLinecap: "round" }) }),
              "Sending…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "Send message",
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }) })
            ] }) })
          ] }, "btn") }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FaqAccordion, {})
  ] });
}
export {
  ContactPage as component
};

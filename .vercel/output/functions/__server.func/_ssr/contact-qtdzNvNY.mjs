import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useContent, d as database } from "./router-CKX5Ucfb.mjs";
import { R as Reveal, a as RevealText, M as MagneticButton } from "./MagneticButton-D99vz1yE.mjs";
import { r as ref, p as push, s as set, b as serverTimestamp } from "../_libs/firebase__database.mjs";
import "../_libs/firebase.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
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
function FaqAccordion() {
  const { content } = useContent();
  const { faqs } = content;
  const [openIndex, setOpenIndex] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-16 lg:py-24 border-t border-border/60", children: [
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
    message: ""
  });
  const [loading, setLoading] = reactExports.useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const enquiriesRef = ref(database, "enquiries");
      const newEnquiryRef = push(enquiriesRef);
      await set(newEnquiryRef, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        timestamp: serverTimestamp()
      });
      toast.success("Message received. We'll be in touch within 24 hours.");
      setForm({
        name: "",
        email: "",
        phone: "",
        message: ""
      });
    } catch (error) {
      console.error("Firebase submission error: ", error);
      toast.error("Failed to send message. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };
  const fields = [{
    name: "name",
    label: "Your name",
    type: "text"
  }, {
    name: "email",
    label: "Email address",
    type: "email"
  }, {
    name: "phone",
    label: "Phone (optional)",
    type: "tel"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[45vh] items-end overflow-hidden border-b border-border pb-12 pt-32 lg:pb-16 lg:pt-44", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[1600px] px-6 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: contactPage.cover.eyebrow }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 text-display-xl text-balance", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: contactPage.cover.titleNormal }),
          " ",
          contactPage.cover.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealText, { text: contactPage.cover.titleItalic, delay: 0.2 }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1600px] gap-20 px-6 lg:grid-cols-12 lg:gap-24 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 lg:col-span-5", children: [
        [{
          label: "Studio",
          lines: [company.address.line1, company.address.line2]
        }, {
          label: "Phone & WhatsApp",
          lines: [company.phone]
        }, {
          label: "Email",
          lines: [company.email]
        }].map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative overflow-hidden border border-border bg-surface/40 p-8 backdrop-blur transition-colors hover:bg-surface lg:p-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-[0.22em] text-gold", children: card.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-1 font-display text-lg lg:text-xl", children: card.lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: l }, l)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 h-px w-0 bg-blue-500 transition-all duration-700 group-hover:w-full" })
        ] }) }, card.label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden border border-border bg-surface", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid-overlay absolute inset-0 opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 animate-ping rounded-full bg-blue-500/50", style: {
              width: 60,
              height: 60,
              left: -30,
              top: -30
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-16 w-16 place-items-center rounded-full border border-blue-500 bg-background text-blue-500", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 22s8-9 8-14a8 8 0 10-16 0c0 5 8 14 8 14z", stroke: "currentColor", strokeWidth: "1.2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "8", r: "2.5", stroke: "currentColor", strokeWidth: "1.2" })
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground", children: contactPage.mapLabel })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: contactPage.enquiryEyebrow }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-display-md", children: contactPage.enquiryTitle })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mt-12 space-y-10", children: [
          fields.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            y: 20
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: false
          }, transition: {
            duration: 0.7,
            delay: i * 0.1
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground", children: f.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: f.name !== "phone", disabled: loading, type: f.type, value: form[f.name], onChange: (e) => setForm({
              ...form,
              [f.name]: e.target.value
            }), className: "mt-2 w-full border-0 border-b border-border bg-transparent py-3 font-display text-2xl text-foreground outline-none transition-colors focus:border-blue-500 lg:text-3xl disabled:opacity-50" })
          ] }, f.name)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            y: 20
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: false
          }, transition: {
            duration: 0.7,
            delay: 0.4
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground", children: "Your project" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, disabled: loading, rows: 4, value: form.message, onChange: (e) => setForm({
              ...form,
              message: e.target.value
            }), className: "mt-2 w-full resize-none border-0 border-b border-border bg-transparent py-3 font-display text-2xl text-foreground outline-none transition-colors focus:border-blue-500 lg:text-3xl disabled:opacity-50" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { type: "submit", disabled: loading, children: loading ? "Sending..." : "Send message" }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FaqAccordion, {})
  ] });
}
export {
  ContactPage as component
};

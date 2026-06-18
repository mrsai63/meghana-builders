import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { R as Reveal } from "./Reveal-C5_Xn81H.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useContent } from "./router-Ds6AiF6t.mjs";
function MagneticButton({ children, to, href, onClick, variant = "primary", className = "", type = "button", disabled }) {
  const ref = reactExports.useRef(null);
  const onMove = (e) => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  const base = "group relative inline-flex items-center gap-3 px-7 py-4 text-xs uppercase tracking-[0.22em] font-mono transition-colors duration-300";
  const styles = variant === "primary" ? `text-white bg-blue-600 ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-500"}` : `text-foreground border border-border ${disabled ? "opacity-50 cursor-not-allowed" : "hover:border-blue-500 hover:text-blue-500"}`;
  const inner = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: "magnetic inline-block", onMouseMove: onMove, onMouseLeave: onLeave, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `${base} ${styles} ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "10", viewBox: "0 0 14 10", className: "transition-transform duration-300 group-hover:translate-x-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 5h12M9 1l4 4-4 4", stroke: "currentColor", strokeWidth: "1.2", fill: "none" }) })
  ] }) });
  if (to) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, children: inner });
  }
  if (href) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, children: inner });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type, onClick, disabled, children: inner });
}
function CtaBlock() {
  const { content } = useContent();
  const { cta } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-10 lg:py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-[1400px] px-6 text-center lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-eyebrow", children: cta.eyebrow }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mx-auto mt-8 max-w-4xl text-display-lg text-balance", children: [
        cta.titleNormal,
        " ",
        cta.titleItalic && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gold", children: cta.titleItalic })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 flex flex-wrap justify-center gap-4", children: [
        cta.primaryLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { to: cta.primaryTo, children: cta.primaryLabel }),
        cta.secondaryLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { href: cta.secondaryHref, variant: "ghost", children: cta.secondaryLabel })
      ] }) })
    ] })
  ] });
}
export {
  CtaBlock as C,
  MagneticButton as M
};

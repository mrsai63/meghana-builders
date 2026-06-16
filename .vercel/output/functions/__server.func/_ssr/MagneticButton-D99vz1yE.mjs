import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function Reveal({
  children,
  delay = 0,
  className = "",
  y = 40
}) {
  const MotionTag = motion.div;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    MotionTag,
    {
      className,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: false, margin: "-80px" },
      variants: {
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.7, 0, 0.2, 1] } }
      },
      children
    }
  );
}
function RevealText({ text, className = "", delay = 0 }) {
  const words = text.split(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      className,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: false, margin: "-60px" },
      variants: { visible: { transition: { staggerChildren: 0.045, delayChildren: delay } } },
      "aria-label": text,
      children: words.map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block overflow-hidden align-bottom", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.span,
        {
          className: "inline-block",
          variants: {
            hidden: { y: "110%" },
            visible: { y: "0%", transition: { duration: 0.85, ease: [0.7, 0, 0.2, 1] } }
          },
          children: [
            w,
            i < words.length - 1 ? " " : ""
          ]
        }
      ) }, i))
    }
  );
}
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
export {
  MagneticButton as M,
  Reveal as R,
  RevealText as a
};

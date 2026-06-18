import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
  duration = 0.55,
  once = false,
  amount = 0.15
}) {
  const getVariants = () => {
    switch (direction) {
      case "up":
        return {
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        };
      case "down":
        return {
          hidden: { opacity: 0, y: -30 },
          visible: { opacity: 1, y: 0 }
        };
      case "left":
        return {
          hidden: { opacity: 0, x: 40 },
          visible: { opacity: 1, x: 0 }
        };
      case "right":
        return {
          hidden: { opacity: 0, x: -40 },
          visible: { opacity: 1, x: 0 }
        };
      case "scale":
        return {
          hidden: { opacity: 0, scale: 0.94 },
          visible: { opacity: 1, scale: 1 }
        };
      case "fade":
      default:
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 }
        };
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once, amount },
      variants: getVariants(),
      transition: {
        duration,
        delay,
        ease: [0.215, 0.61, 0.355, 1]
        // premium cubic-bezier easing similar to Apple / Stripe
      },
      children
    }
  );
}
function StaggerContainer({
  children,
  className = "",
  delay = 0,
  staggerDelay = 0.1,
  once = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once, amount: 0.1 },
      variants: {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay
          }
        }
      },
      children
    }
  );
}
function StaggerItem({
  children,
  className = "",
  direction = "up"
}) {
  const getVariants = () => {
    switch (direction) {
      case "up":
        return {
          hidden: { opacity: 0, y: 25 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.215, 0.61, 0.355, 1] } }
        };
      case "down":
        return {
          hidden: { opacity: 0, y: -25 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.215, 0.61, 0.355, 1] } }
        };
      case "left":
        return {
          hidden: { opacity: 0, x: 30 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.215, 0.61, 0.355, 1] } }
        };
      case "right":
        return {
          hidden: { opacity: 0, x: -30 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.215, 0.61, 0.355, 1] } }
        };
      case "scale":
        return {
          hidden: { opacity: 0, scale: 0.95 },
          visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: [0.215, 0.61, 0.355, 1] } }
        };
      case "fade":
      default:
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.6 } }
        };
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className, variants: getVariants(), children });
}
function RevealText({
  text,
  className = "",
  delay = 0,
  duration = 0.85
}) {
  if (!text) return null;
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
            visible: { y: "0%", transition: { duration, ease: [0.7, 0, 0.2, 1] } }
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
export {
  Reveal as R,
  StaggerContainer as S,
  RevealText as a,
  StaggerItem as b
};

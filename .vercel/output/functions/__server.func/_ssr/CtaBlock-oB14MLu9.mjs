import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { R as Reveal, M as MagneticButton } from "./MagneticButton-D99vz1yE.mjs";
import { u as useContent } from "./router-CKX5Ucfb.mjs";
function CtaBlock() {
  const { content } = useContent();
  const { cta } = content;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-16 lg:py-24", children: [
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
  CtaBlock as C
};

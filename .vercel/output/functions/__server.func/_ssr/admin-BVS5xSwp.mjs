import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useContent, a as defaultContent, d as database, b as imageKitConfig } from "./router-Ds6AiF6t.mjs";
import { a as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-9JTN2Tli.mjs";
import { r as ref, o as onValue, c as remove } from "../_libs/firebase__database.mjs";
import "../_libs/firebase.mjs";
import "../_libs/seroval.mjs";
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
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/lenis.mjs";
import "../_libs/gsap.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const getImageKitAuthSignature = createServerFn({
  method: "GET"
}).handler(createSsrRpc("23487192144e903587bfa4e9c121d2e3697d1c65be0e258b212af1ab75c36d81"));
function AdminDashboard() {
  const {
    content,
    saveContent,
    loading
  } = useContent();
  const [password, setPassword] = reactExports.useState("");
  const [isAuthenticated, setIsAuthenticated] = reactExports.useState(false);
  const [activeTab, setActiveTab] = reactExports.useState("home");
  const [state, setState] = reactExports.useState(defaultContent);
  const [saving, setSaving] = reactExports.useState(false);
  const [enquiries, setEnquiries] = reactExports.useState({});
  reactExports.useEffect(() => {
    const enquiriesRef = ref(database, "siteContent/enquiries");
    const unsub = onValue(enquiriesRef, (snap) => {
      setEnquiries(snap.val() || {});
    });
    return () => unsub();
  }, []);
  reactExports.useEffect(() => {
    if (content) {
      setState(content);
    }
  }, [content]);
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "meghana2025") {
      setIsAuthenticated(true);
      toast.success("Access granted. Welcome back.");
    } else {
      toast.error("Invalid passcode. Please try again.");
    }
  };
  const handleSave = async () => {
    setSaving(true);
    try {
      await saveContent(state);
      toast.success("CMS configurations successfully synced with database.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to sync changes with Firebase database.");
    } finally {
      setSaving(false);
    }
  };
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground", children: "Checking blueprints..." })
    ] }) });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-25" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-md border border-border/80 bg-surface/30 p-8 backdrop-blur lg:p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-gold", children: "Meghana Builders" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-3xl", children: "CMS Control" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: "Enter access code to manage website blueprint." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "mt-8 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Passcode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "••••••••", required: true, className: "w-full border-0 border-b border-border bg-transparent py-3 text-center font-display text-2xl outline-none focus:border-gold transition-colors" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "w-full bg-blue-600 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white hover:bg-blue-500 transition-colors", children: "Unlock Terminal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 text-center text-[10px] text-muted-foreground/50", children: [
          "Hint: default passcode is ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-gold/70", children: "meghana2025" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background text-foreground pt-32 pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-overlay opacity-10 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1600px] px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border/60 pb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-[0.22em] text-gold", children: "CMS Studio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-4xl lg:text-5xl", children: "Content Controller" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleSave, disabled: saving, className: "bg-blue-600 px-8 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white hover:bg-blue-500 disabled:opacity-50 transition-colors", children: saving ? "Syncing..." : "Sync Changes" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 grid gap-10 lg:grid-cols-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 lg:sticky lg:top-28 h-fit space-y-1 border border-border bg-surface/10 p-5 backdrop-blur-md rounded-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-2 border-b border-border/40 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-gold/80 font-semibold", children: "Console Blueprint" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 max-h-[72vh] overflow-y-auto pr-1 scrollbar-thin", children: [{
            id: "home",
            label: "Home Page"
          }, {
            id: "about",
            label: "About Page"
          }, {
            id: "services",
            label: "Services Page"
          }, {
            id: "projects",
            label: "Projects Page"
          }, {
            id: "contact",
            label: "Contact Page"
          }, {
            id: "enquiries",
            label: "Enquiries",
            badge: Object.keys(enquiries).length
          }, {
            id: "blogs",
            label: "Blog Posts"
          }, {
            id: "general",
            label: "Global Settings"
          }, {
            id: "nav",
            label: "Header Navigation"
          }, {
            id: "footer",
            label: "Footer Settings"
          }, {
            id: "preloader",
            label: "Preloader Milestones"
          }, {
            id: "seo",
            label: "SEO Metadata"
          }].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActiveTab(t.id), className: `w-full text-left px-4 py-3 font-mono text-[11px] uppercase tracking-[0.15em] border-l-2 transition-all rounded-sm flex items-center justify-between ${activeTab === t.id ? "border-gold bg-blue-500/10 text-gold font-medium pl-5 shadow-sm" : "border-border/10 text-muted-foreground hover:text-foreground hover:bg-surface/30 hover:pl-5"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t.label }),
            t.badge > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-background text-[9px] font-bold", children: t.badge })
          ] }, t.id)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-9 border border-border bg-surface/20 p-8 lg:p-12 backdrop-blur", children: [
          activeTab === "home" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "1. Hero Section Banner" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Eyebrow Text", value: state.hero.eyebrow, onChange: (v) => setState({
                ...state,
                hero: {
                  ...state.hero,
                  eyebrow: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Title Lines (One per line)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: state.hero.titleLines.join("\n"), onChange: (e) => setState({
                  ...state,
                  hero: {
                    ...state.hero,
                    titleLines: e.target.value.split("\n")
                  }
                }), className: "w-full border border-border bg-surface/40 p-4 font-mono text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Subtitle Text", value: state.hero.subtitle, onChange: (v) => setState({
                ...state,
                hero: {
                  ...state.hero,
                  subtitle: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Primary CTA Label", value: state.hero.primaryCta.label, onChange: (v) => setState({
                  ...state,
                  hero: {
                    ...state.hero,
                    primaryCta: {
                      ...state.hero.primaryCta,
                      label: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Secondary CTA Label", value: state.hero.secondaryCta.label, onChange: (v) => setState({
                  ...state,
                  hero: {
                    ...state.hero,
                    secondaryCta: {
                      ...state.hero.secondaryCta,
                      label: v
                    }
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-t border-border/60 pt-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Background Media Setup" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground", children: "Media Type:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer font-mono text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", name: "heroBgType", checked: state.hero.backgroundType !== "video", onChange: () => setState({
                      ...state,
                      hero: {
                        ...state.hero,
                        backgroundType: "image"
                      }
                    }), className: "accent-gold" }),
                    "Static Image"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer font-mono text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", name: "heroBgType", checked: state.hero.backgroundType === "video", onChange: () => setState({
                      ...state,
                      hero: {
                        ...state.hero,
                        backgroundType: "video"
                      }
                    }), className: "accent-gold" }),
                    "Looping Video"
                  ] })
                ] }),
                state.hero.backgroundType === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Background Video (MP4 / WebM)", value: state.hero.videoUrl || "", onChange: (v) => setState({
                    ...state,
                    hero: {
                      ...state.hero,
                      videoUrl: v
                    }
                  }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Fallback Background Image", value: state.hero.image, onChange: (v) => setState({
                    ...state,
                    hero: {
                      ...state.hero,
                      image: v
                    }
                  }) })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Background Banner Image", value: state.hero.image, onChange: (v) => setState({
                  ...state,
                  hero: {
                    ...state.hero,
                    image: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2 pt-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RangeInput, { label: "Background Media Opacity (Visibility)", value: state.hero.videoOpacity !== void 0 ? state.hero.videoOpacity : 100, onChange: (v) => setState({
                    ...state,
                    hero: {
                      ...state.hero,
                      videoOpacity: v
                    }
                  }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RangeInput, { label: "Dark Tint Overlay Opacity", value: state.hero.overlayOpacity !== void 0 ? state.hero.overlayOpacity : 30, onChange: (v) => setState({
                    ...state,
                    hero: {
                      ...state.hero,
                      overlayOpacity: v
                    }
                  }) })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "2. Value Stats Strip" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: state.stats.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-4 bg-surface/35 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
                  "Stat 0",
                  idx + 1
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Numerical Value", value: String(s.value), onChange: (v) => {
                  const newStats = [...state.stats];
                  newStats[idx] = {
                    ...newStats[idx],
                    value: Number(v) || 0
                  };
                  setState({
                    ...state,
                    stats: newStats
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Suffix (e.g. +, yrs, M)", value: s.suffix, onChange: (v) => {
                  const newStats = [...state.stats];
                  newStats[idx] = {
                    ...newStats[idx],
                    suffix: v
                  };
                  setState({
                    ...state,
                    stats: newStats
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Label Text", value: s.label, onChange: (v) => {
                  const newStats = [...state.stats];
                  newStats[idx] = {
                    ...newStats[idx],
                    label: v
                  };
                  setState({
                    ...state,
                    stats: newStats
                  });
                } })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6 bg-blue-500/5 p-4 rounded-sm border border-border/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/40 pb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg text-gold font-semibold", children: "3. Homepage About Section" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground", children: "Main Landing Page" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Homepage About Eyebrow", value: state.about.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Homepage About Title", value: state.about.title || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    title: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Studio Location Label", value: state.about.studioLocation || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    studioLocation: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "About Paragraphs (One per line)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: state.about.body.join("\n"), onChange: (e) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    body: e.target.value.split("\n")
                  }
                }), className: "w-full border border-border bg-surface/40 p-4 font-mono text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Homepage About Image", value: state.about.image, onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  image: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "4. Homepage Chairman's Note" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Chairman Eyebrow", value: state.chairman?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  chairman: {
                    ...state.chairman,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Chairman Name", value: state.chairman?.name || "", onChange: (v) => setState({
                  ...state,
                  chairman: {
                    ...state.chairman,
                    name: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Chairman Title", value: state.chairman?.title || "", onChange: (v) => setState({
                  ...state,
                  chairman: {
                    ...state.chairman,
                    title: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Chairman Quote", value: state.chairman?.quote || "", onChange: (v) => setState({
                  ...state,
                  chairman: {
                    ...state.chairman,
                    quote: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Chairman Message" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: state.chairman?.message || "", onChange: (e) => setState({
                  ...state,
                  chairman: {
                    ...state.chairman,
                    message: e.target.value
                  }
                }), className: "w-full border border-border bg-surface/40 p-4 font-display text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Chairman Photo", value: state.chairman?.image || "", onChange: (v) => setState({
                ...state,
                chairman: {
                  ...state.chairman,
                  image: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "5. Projects Showcase Headers" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Showcase Eyebrow", value: state.projectsShowcase?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  projectsShowcase: {
                    ...state.projectsShowcase,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Showcase Title Normal", value: state.projectsShowcase?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  projectsShowcase: {
                    ...state.projectsShowcase,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Showcase Title Italic", value: state.projectsShowcase?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  projectsShowcase: {
                    ...state.projectsShowcase,
                    titleItalic: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Link Index Text", value: state.projectsShowcase?.linkText || "", onChange: (v) => setState({
                  ...state,
                  projectsShowcase: {
                    ...state.projectsShowcase,
                    linkText: v
                  }
                }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "6. Why Choose Us Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Section Eyebrow", value: state.whyUsPage?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  whyUsPage: {
                    ...state.whyUsPage,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Normal Text", value: state.whyUsPage?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  whyUsPage: {
                    ...state.whyUsPage,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Italicized Text", value: state.whyUsPage?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  whyUsPage: {
                    ...state.whyUsPage,
                    titleItalic: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold mb-4", children: "Why Choose Us Pillars" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2", children: state.whyUs.map((w, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Column Number (e.g. 01)", value: w.num, onChange: (v) => {
                  const newWhy = [...state.whyUs];
                  newWhy[idx] = {
                    ...newWhy[idx],
                    num: v
                  };
                  setState({
                    ...state,
                    whyUs: newWhy
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Pillar Header", value: w.title, onChange: (v) => {
                  const newWhy = [...state.whyUs];
                  newWhy[idx] = {
                    ...newWhy[idx],
                    title: v
                  };
                  setState({
                    ...state,
                    whyUs: newWhy
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Pillar Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: w.body, onChange: (e) => {
                    const newWhy = [...state.whyUs];
                    newWhy[idx] = {
                      ...newWhy[idx],
                      body: e.target.value
                    };
                    setState({
                      ...state,
                      whyUs: newWhy
                    });
                  }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Pillar Cover Image", value: w.image || "", onChange: (v) => {
                  const newWhy = [...state.whyUs];
                  newWhy[idx] = {
                    ...newWhy[idx],
                    image: v
                  };
                  setState({
                    ...state,
                    whyUs: newWhy
                  });
                } })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "7. Testimonials Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Section Eyebrow", value: state.testimonialsPage?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  testimonialsPage: {
                    ...state.testimonialsPage,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Section Subtitle", value: state.testimonialsPage?.subtitle || "", onChange: (v) => setState({
                  ...state,
                  testimonialsPage: {
                    ...state.testimonialsPage,
                    subtitle: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/40 pb-3 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Client Reviews" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  setState({
                    ...state,
                    testimonials: [...state.testimonials, {
                      name: "Client Name",
                      role: "Role",
                      body: "Client review body."
                    }]
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Testimonial" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: state.testimonials.map((t, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  const newTest = state.testimonials.filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    testimonials: newTest
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Client Name", value: t.name, onChange: (v) => {
                    const newTest = [...state.testimonials];
                    newTest[idx] = {
                      ...newTest[idx],
                      name: v
                    };
                    setState({
                      ...state,
                      testimonials: newTest
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Client Role (e.g., Homeowner)", value: t.role, onChange: (v) => {
                    const newTest = [...state.testimonials];
                    newTest[idx] = {
                      ...newTest[idx],
                      role: v
                    };
                    setState({
                      ...state,
                      testimonials: newTest
                    });
                  } })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Testimonial Quote" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: t.body, onChange: (e) => {
                    const newTest = [...state.testimonials];
                    newTest[idx] = {
                      ...newTest[idx],
                      body: e.target.value
                    };
                    setState({
                      ...state,
                      testimonials: newTest
                    });
                  }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                ] })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-gold font-semibold", children: "8. Bottom Call-to-Action Block" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "CTA Eyebrow", value: state.cta?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Normal Text", value: state.cta?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Italic Text", value: state.cta?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    titleItalic: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Primary Button Label", value: state.cta?.primaryLabel || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    primaryLabel: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Primary Button Path (e.g. /contact)", value: state.cta?.primaryTo || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    primaryTo: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Secondary Button Label", value: state.cta?.secondaryLabel || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    secondaryLabel: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Secondary Button Href (e.g. WhatsApp Link)", value: state.cta?.secondaryHref || "", onChange: (v) => setState({
                  ...state,
                  cta: {
                    ...state.cta,
                    secondaryHref: v
                  }
                }) })
              ] })
            ] })
          ] }),
          activeTab === "general" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Company Metadata" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Company Name", value: state.company.name, onChange: (v) => setState({
                ...state,
                company: {
                  ...state.company,
                  name: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Tagline", value: state.company.tagline, onChange: (v) => setState({
                ...state,
                company: {
                  ...state.company,
                  tagline: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Contact Phone", value: state.company.phone, onChange: (v) => setState({
                ...state,
                company: {
                  ...state.company,
                  phone: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Contact Email", value: state.company.email, onChange: (v) => setState({
                ...state,
                company: {
                  ...state.company,
                  email: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "WhatsApp Chat URL", value: state.company.whatsapp, onChange: (v) => setState({
                ...state,
                company: {
                  ...state.company,
                  whatsapp: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "City Location", value: state.company.city, onChange: (v) => setState({
                ...state,
                company: {
                  ...state.company,
                  city: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-t border-border/60 pt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.15em] text-gold", children: "Identity & Branding" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Company Logo (Nav Header)", value: state.company.logo || "", onChange: (v) => setState({
                  ...state,
                  company: {
                    ...state.company,
                    logo: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Browser Favicon (.ico / .png)", value: state.company.favicon || "", onChange: (v) => setState({
                  ...state,
                  company: {
                    ...state.company,
                    favicon: v
                  }
                }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground", children: "Office Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Line 1", value: state.company.address.line1, onChange: (v) => setState({
                  ...state,
                  company: {
                    ...state.company,
                    address: {
                      ...state.company.address,
                      line1: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Line 2", value: state.company.address.line2, onChange: (v) => setState({
                  ...state,
                  company: {
                    ...state.company,
                    address: {
                      ...state.company.address,
                      line2: v
                    }
                  }
                }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground", children: "Social Links" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-3", children: state.company.social.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: `${s.label} URL`, value: s.href, onChange: (v) => {
                const newSocial = [...state.company.social];
                newSocial[idx] = {
                  ...newSocial[idx],
                  href: v
                };
                setState({
                  ...state,
                  company: {
                    ...state.company,
                    social: newSocial
                  }
                });
              } }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-t border-border/60 pt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/60 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-gold", children: "Client Logos & Partners" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  const newPartner = {
                    name: "New Partner",
                    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200&h=100"
                  };
                  setState({
                    ...state,
                    partners: [...state.partners || [], newPartner]
                  });
                  toast.success("New partner logo slot added to local state.");
                }, className: "border border-gold px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-background transition-colors", children: "+ Add Partner" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-3", children: (state.partners || []).map((partner, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-4 bg-surface/10 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/40 pb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
                    "Partner #",
                    idx + 1
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                    setState({
                      ...state,
                      partners: state.partners.filter((_, i) => i !== idx)
                    });
                    toast.info("Partner slot removed.");
                  }, className: "text-[10px] font-mono text-red-400 hover:text-red-300", children: "Remove" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Partner Name", value: partner.name, onChange: (v) => {
                  const updated = [...state.partners];
                  updated[idx] = {
                    ...partner,
                    name: v
                  };
                  setState({
                    ...state,
                    partners: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Partner Logo", value: partner.logo, onChange: (v) => {
                  const updated = [...state.partners];
                  updated[idx] = {
                    ...partner,
                    logo: v
                  };
                  setState({
                    ...state,
                    partners: updated
                  });
                } })
              ] }, partner.name + idx)) })
            ] })
          ] }),
          activeTab === "about" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "About Page Header" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Header Eyebrow", value: state.about.headerEyebrow || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  headerEyebrow: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Header Title Line 1", value: state.about.headerTitle || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  headerTitle: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Header Title Line 2 (Italic)", value: state.about.headerSubtitle || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  headerSubtitle: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Studio Location Label", value: state.about.studioLocation || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  studioLocation: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Header Background Cover Image", value: state.about.imageBanner || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  imageBanner: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Brand Narrative Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Narrative Eyebrow", value: state.about.narrativeEyebrow || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  narrativeEyebrow: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Narrative Title", value: state.about.narrativeTitle || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  narrativeTitle: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Narrative Paragraphs (One per line)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: state.about.body.join("\n"), onChange: (e) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    body: e.target.value.split("\n")
                  }
                }), className: "w-full border border-border bg-surface/40 p-4 font-mono text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Narrative Section Cover Image", value: state.about.image, onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  image: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-border/60 pt-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Mission & Vision" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2", children: state.about.pillars.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border border-border/60 p-4 bg-surface/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: `${idx === 0 ? "Mission" : "Vision"} Header`, value: p.title, onChange: (v) => {
                    const newPillars = [...state.about.pillars];
                    newPillars[idx] = {
                      ...newPillars[idx],
                      title: v
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        pillars: newPillars
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Description Body" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: p.body, onChange: (e) => {
                      const newPillars = [...state.about.pillars];
                      newPillars[idx] = {
                        ...newPillars[idx],
                        body: e.target.value
                      };
                      setState({
                        ...state,
                        about: {
                          ...state.about,
                          pillars: newPillars
                        }
                      });
                    }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                  ] })
                ] }, idx)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Founder's Letter (About Page)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Letter Eyebrow", value: state.about.aboutChairman?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    aboutChairman: {
                      ...state.about.aboutChairman,
                      eyebrow: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Founder Name", value: state.about.aboutChairman?.name || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    aboutChairman: {
                      ...state.about.aboutChairman,
                      name: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Founder Role", value: state.about.aboutChairman?.role || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    aboutChairman: {
                      ...state.about.aboutChairman,
                      role: v
                    }
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Letter Title/Quote Headline", value: state.about.aboutChairman?.title || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  aboutChairman: {
                    ...state.about.aboutChairman,
                    title: v
                  }
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Letter Body Paragraphs (One per line)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: state.about.aboutChairman?.paragraphs?.join("\n") || "", onChange: (e) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    aboutChairman: {
                      ...state.about.aboutChairman,
                      paragraphs: e.target.value.split("\n")
                    }
                  }
                }), className: "w-full border border-border bg-surface/40 p-4 font-mono text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Founder Image", value: state.about.aboutChairman?.image || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  aboutChairman: {
                    ...state.about.aboutChairman,
                    image: v
                  }
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-border/60 pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Founder's Values" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-3", children: (state.about.aboutChairman?.values || []).map((val, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border border-border/60 p-4 bg-surface/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: `Value ${idx + 1} Title`, value: val.title, onChange: (v) => {
                    const newVals = [...state.about.aboutChairman?.values || []];
                    newVals[idx] = {
                      ...newVals[idx],
                      title: v
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        aboutChairman: {
                          ...state.about.aboutChairman,
                          values: newVals
                        }
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: [
                      "Value ",
                      idx + 1,
                      " Description"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: val.desc, onChange: (e) => {
                      const newVals = [...state.about.aboutChairman?.values || []];
                      newVals[idx] = {
                        ...newVals[idx],
                        desc: e.target.value
                      };
                      setState({
                        ...state,
                        about: {
                          ...state.about,
                          aboutChairman: {
                            ...state.about.aboutChairman,
                            values: newVals
                          }
                        }
                      });
                    }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                  ] })
                ] }, idx)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Atelier Philosophy Section" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Philosophy Eyebrow", value: state.about.philosophy?.eyebrow || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  philosophy: {
                    ...state.about.philosophy,
                    eyebrow: v
                  }
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Philosophy Headline", value: state.about.philosophy?.title || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  philosophy: {
                    ...state.about.philosophy,
                    title: v
                  }
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Philosophy Description", value: state.about.philosophy?.description || "", onChange: (v) => setState({
                ...state,
                about: {
                  ...state.about,
                  philosophy: {
                    ...state.about.philosophy,
                    description: v
                  }
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-border/60 pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Philosophy Cards (4 Items)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2", children: (state.about.philosophy?.items || []).map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border border-border/60 p-4 bg-surface/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
                    "Card ",
                    item.num
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Card Title", value: item.title, onChange: (v) => {
                    const newItems = [...state.about.philosophy?.items || []];
                    newItems[idx] = {
                      ...newItems[idx],
                      title: v
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        philosophy: {
                          ...state.about.philosophy,
                          items: newItems
                        }
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Card Description" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: item.description, onChange: (e) => {
                      const newItems = [...state.about.philosophy?.items || []];
                      newItems[idx] = {
                        ...newItems[idx],
                        description: e.target.value
                      };
                      setState({
                        ...state,
                        about: {
                          ...state.about,
                          philosophy: {
                            ...state.about.philosophy,
                            items: newItems
                          }
                        }
                      });
                    }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Card Background Image", value: item.image, onChange: (v) => {
                    const newItems = [...state.about.philosophy?.items || []];
                    newItems[idx] = {
                      ...newItems[idx],
                      image: v
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        philosophy: {
                          ...state.about.philosophy,
                          items: newItems
                        }
                      }
                    });
                  } })
                ] }, idx)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Historical Timeline" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newMilestones = [...state.about.timeline?.milestones || [], {
                    year: "2027",
                    title: "New Landmark",
                    description: "Timeline milestone description details here.",
                    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600&h=400"
                  }];
                  setState({
                    ...state,
                    about: {
                      ...state.about,
                      timeline: {
                        ...state.about.timeline,
                        milestones: newMilestones
                      }
                    }
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Milestone" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Timeline Eyebrow", value: state.about.timeline?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    timeline: {
                      ...state.about.timeline,
                      eyebrow: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Timeline Title", value: state.about.timeline?.title || "", onChange: (v) => setState({
                  ...state,
                  about: {
                    ...state.about,
                    timeline: {
                      ...state.about.timeline,
                      title: v
                    }
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: (state.about.timeline?.milestones || []).map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newMilestones = (state.about.timeline?.milestones || []).filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    about: {
                      ...state.about,
                      timeline: {
                        ...state.about.timeline,
                        milestones: newMilestones
                      }
                    }
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Milestone Year", value: m.year, onChange: (v) => {
                    const newMilestones = [...state.about.timeline?.milestones || []];
                    newMilestones[idx] = {
                      ...newMilestones[idx],
                      year: v
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        timeline: {
                          ...state.about.timeline,
                          milestones: newMilestones
                        }
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Milestone Title", value: m.title, onChange: (v) => {
                    const newMilestones = [...state.about.timeline?.milestones || []];
                    newMilestones[idx] = {
                      ...newMilestones[idx],
                      title: v
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        timeline: {
                          ...state.about.timeline,
                          milestones: newMilestones
                        }
                      }
                    });
                  } }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Milestone Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: m.description, onChange: (e) => {
                    const newMilestones = [...state.about.timeline?.milestones || []];
                    newMilestones[idx] = {
                      ...newMilestones[idx],
                      description: e.target.value
                    };
                    setState({
                      ...state,
                      about: {
                        ...state.about,
                        timeline: {
                          ...state.about.timeline,
                          milestones: newMilestones
                        }
                      }
                    });
                  }, className: "w-full border border-border bg-surface/40 p-4 font-display text-sm outline-none focus:border-gold" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Milestone Image", value: m.image, onChange: (v) => {
                  const newMilestones = [...state.about.timeline?.milestones || []];
                  newMilestones[idx] = {
                    ...newMilestones[idx],
                    image: v
                  };
                  setState({
                    ...state,
                    about: {
                      ...state.about,
                      timeline: {
                        ...state.about.timeline,
                        milestones: newMilestones
                      }
                    }
                  });
                } })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-t border-border/60 pt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/60 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Team Members & Leadership" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  const newLeader = {
                    name: "New Leader",
                    role: "Executive Developer",
                    bio: "Leader bio and historical background.",
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800"
                  };
                  setState({
                    ...state,
                    leaders: [...state.leaders || [], newLeader]
                  });
                  toast.success("New team member added to local state. Save changes to sync.");
                }, className: "border border-gold px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-background transition-colors", children: "+ Add Member" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2", children: (state.leaders || []).map((leader, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 bg-surface/10 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  if (confirm(`Remove "${leader.name}"?`)) {
                    setState({
                      ...state,
                      leaders: state.leaders.filter((_, i) => i !== idx)
                    });
                    toast.info("Team member removed from local state.");
                  }
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Remove" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Name", value: leader.name, onChange: (v) => {
                  const updated = [...state.leaders];
                  updated[idx] = {
                    ...leader,
                    name: v
                  };
                  setState({
                    ...state,
                    leaders: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Role / Title", value: leader.role, onChange: (v) => {
                  const updated = [...state.leaders];
                  updated[idx] = {
                    ...leader,
                    role: v
                  };
                  setState({
                    ...state,
                    leaders: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Member Photo", value: leader.image, onChange: (v) => {
                  const updated = [...state.leaders];
                  updated[idx] = {
                    ...leader,
                    image: v
                  };
                  setState({
                    ...state,
                    leaders: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Short Biography" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: leader.bio, onChange: (e) => {
                    const updated = [...state.leaders];
                    updated[idx] = {
                      ...leader,
                      bio: e.target.value
                    };
                    setState({
                      ...state,
                      leaders: updated
                    });
                  }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                ] })
              ] }, leader.name + idx)) })
            ] })
          ] }),
          activeTab === "projects" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Projects Page Cover Banner" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Cover Eyebrow", value: state.projectsPage?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  projectsPage: {
                    ...state.projectsPage,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Cover Title Normal", value: state.projectsPage?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  projectsPage: {
                    ...state.projectsPage,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Cover Title Italic", value: state.projectsPage?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  projectsPage: {
                    ...state.projectsPage,
                    titleItalic: v
                  }
                }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border/60 pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectsEditor, { projects: state.projects, onChange: (p) => setState({
              ...state,
              projects: p
            }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Active Projects Portals" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newItems = [...state.currentProjects?.items || [], {
                    name: "New Portal",
                    description: "Active masterplan description.",
                    url: "https://example.com",
                    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800&h=600"
                  }];
                  setState({
                    ...state,
                    currentProjects: {
                      ...state.currentProjects,
                      items: newItems
                    }
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Portal Link" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Section Eyebrow", value: state.currentProjects?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  currentProjects: {
                    ...state.currentProjects,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Normal", value: state.currentProjects?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  currentProjects: {
                    ...state.currentProjects,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Italic", value: state.currentProjects?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  currentProjects: {
                    ...state.currentProjects,
                    titleItalic: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Section Description", value: state.currentProjects?.description || "", onChange: (v) => setState({
                ...state,
                currentProjects: {
                  ...state.currentProjects,
                  description: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 mt-4", children: (state.currentProjects?.items || []).map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newItems = (state.currentProjects?.items || []).filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    currentProjects: {
                      ...state.currentProjects,
                      items: newItems
                    }
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Portal Name", value: item.name, onChange: (v) => {
                    const newItems = [...state.currentProjects?.items || []];
                    newItems[idx] = {
                      ...newItems[idx],
                      name: v
                    };
                    setState({
                      ...state,
                      currentProjects: {
                        ...state.currentProjects,
                        items: newItems
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Target URL", value: item.url, onChange: (v) => {
                    const newItems = [...state.currentProjects?.items || []];
                    newItems[idx] = {
                      ...newItems[idx],
                      url: v
                    };
                    setState({
                      ...state,
                      currentProjects: {
                        ...state.currentProjects,
                        items: newItems
                      }
                    });
                  } })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Portal Description", value: item.description, onChange: (v) => {
                  const newItems = [...state.currentProjects?.items || []];
                  newItems[idx] = {
                    ...newItems[idx],
                    description: v
                  };
                  setState({
                    ...state,
                    currentProjects: {
                      ...state.currentProjects,
                      items: newItems
                    }
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Cover Image", value: item.image, onChange: (v) => {
                  const newItems = [...state.currentProjects?.items || []];
                  newItems[idx] = {
                    ...newItems[idx],
                    image: v
                  };
                  setState({
                    ...state,
                    currentProjects: {
                      ...state.currentProjects,
                      items: newItems
                    }
                  });
                } })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Flagship Landmark Spotlight" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Section Eyebrow", value: state.flagshipLandmark?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  flagshipLandmark: {
                    ...state.flagshipLandmark,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Spotlight Title (Normal)", value: state.flagshipLandmark?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  flagshipLandmark: {
                    ...state.flagshipLandmark,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Spotlight Title (Italic)", value: state.flagshipLandmark?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  flagshipLandmark: {
                    ...state.flagshipLandmark,
                    titleItalic: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Spotlight Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: state.flagshipLandmark?.description || "", onChange: (e) => setState({
                  ...state,
                  flagshipLandmark: {
                    ...state.flagshipLandmark,
                    description: e.target.value
                  }
                }), className: "w-full border border-border bg-surface/40 p-4 font-display text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Spotlight Photo", value: state.flagshipLandmark?.image || "", onChange: (v) => setState({
                ...state,
                flagshipLandmark: {
                  ...state.flagshipLandmark,
                  image: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-border/60 pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Highlight Metrics" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-3", children: (state.flagshipLandmark?.metrics || []).map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 border border-border/60 p-4 bg-surface/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: `Metric ${idx + 1} Label`, value: m.label, onChange: (v) => {
                    const newMetrics = [...state.flagshipLandmark?.metrics || []];
                    newMetrics[idx] = {
                      ...newMetrics[idx],
                      label: v
                    };
                    setState({
                      ...state,
                      flagshipLandmark: {
                        ...state.flagshipLandmark,
                        metrics: newMetrics
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: `Metric ${idx + 1} Value`, value: m.value, onChange: (v) => {
                    const newMetrics = [...state.flagshipLandmark?.metrics || []];
                    newMetrics[idx] = {
                      ...newMetrics[idx],
                      value: v
                    };
                    setState({
                      ...state,
                      flagshipLandmark: {
                        ...state.flagshipLandmark,
                        metrics: newMetrics
                      }
                    });
                  } })
                ] }, idx)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Project Literature (Downloads)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newBrochures = [...state.projectLiterature?.brochures || [], {
                    name: "New Catalog",
                    size: "PDF · 5.0 MB",
                    url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600&h=800"
                  }];
                  setState({
                    ...state,
                    projectLiterature: {
                      ...state.projectLiterature,
                      brochures: newBrochures
                    }
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Booklet" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Downloads Eyebrow", value: state.projectLiterature?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  projectLiterature: {
                    ...state.projectLiterature,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Headline Normal", value: state.projectLiterature?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  projectLiterature: {
                    ...state.projectLiterature,
                    titleNormal: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Headline Italic", value: state.projectLiterature?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  projectLiterature: {
                    ...state.projectLiterature,
                    titleItalic: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Literature Description Tagline", value: state.projectLiterature?.description || "", onChange: (v) => setState({
                ...state,
                projectLiterature: {
                  ...state.projectLiterature,
                  description: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 mt-4", children: (state.projectLiterature?.brochures || []).map((b, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newBrochures = (state.projectLiterature?.brochures || []).filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    projectLiterature: {
                      ...state.projectLiterature,
                      brochures: newBrochures
                    }
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Booklet Name", value: b.name, onChange: (v) => {
                    const newBrochures = [...state.projectLiterature?.brochures || []];
                    newBrochures[idx] = {
                      ...newBrochures[idx],
                      name: v
                    };
                    setState({
                      ...state,
                      projectLiterature: {
                        ...state.projectLiterature,
                        brochures: newBrochures
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Booklet Size (e.g. PDF · 10 MB)", value: b.size, onChange: (v) => {
                    const newBrochures = [...state.projectLiterature?.brochures || []];
                    newBrochures[idx] = {
                      ...newBrochures[idx],
                      size: v
                    };
                    setState({
                      ...state,
                      projectLiterature: {
                        ...state.projectLiterature,
                        brochures: newBrochures
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Download PDF", value: b.url, onChange: (v) => {
                    const newBrochures = [...state.projectLiterature?.brochures || []];
                    newBrochures[idx] = {
                      ...newBrochures[idx],
                      url: v
                    };
                    setState({
                      ...state,
                      projectLiterature: {
                        ...state.projectLiterature,
                        brochures: newBrochures
                      }
                    });
                  } })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Booklet Thumbnail Cover", value: b.image, onChange: (v) => {
                  const newBrochures = [...state.projectLiterature?.brochures || []];
                  newBrochures[idx] = {
                    ...newBrochures[idx],
                    image: v
                  };
                  setState({
                    ...state,
                    projectLiterature: {
                      ...state.projectLiterature,
                      brochures: newBrochures
                    }
                  });
                } })
              ] }, idx)) })
            ] })
          ] }),
          activeTab === "services" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Services Page Cover Banner" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Cover Eyebrow", value: state.servicesPage?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  servicesPage: {
                    ...state.servicesPage,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Line 1", value: state.servicesPage?.titleFirst || "", onChange: (v) => setState({
                  ...state,
                  servicesPage: {
                    ...state.servicesPage,
                    titleFirst: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title Line 2 (Italic)", value: state.servicesPage?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  servicesPage: {
                    ...state.servicesPage,
                    titleItalic: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Cover Description Tagline", value: state.servicesPage?.description || "", onChange: (v) => setState({
                ...state,
                servicesPage: {
                  ...state.servicesPage,
                  description: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-gold font-semibold", children: "Quick Stat Pills" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-3", children: (state.servicesPage?.metrics || [{
                n: "9+",
                label: "Specialisations"
              }, {
                n: "50+",
                label: "Projects Delivered"
              }, {
                n: "7+",
                label: "Years of Excellence"
              }]).map((metric, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-4 bg-surface/35 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
                  "Stat Pill 0",
                  idx + 1
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Value (e.g. 9+)", value: metric.n, onChange: (v) => {
                  const newMetrics = [...state.servicesPage?.metrics || [{
                    n: "9+",
                    label: "Specialisations"
                  }, {
                    n: "50+",
                    label: "Projects Delivered"
                  }, {
                    n: "7+",
                    label: "Years of Excellence"
                  }]];
                  newMetrics[idx] = {
                    ...newMetrics[idx],
                    n: v
                  };
                  setState({
                    ...state,
                    servicesPage: {
                      ...state.servicesPage,
                      metrics: newMetrics
                    }
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Label", value: metric.label, onChange: (v) => {
                  const newMetrics = [...state.servicesPage?.metrics || [{
                    n: "9+",
                    label: "Specialisations"
                  }, {
                    n: "50+",
                    label: "Projects Delivered"
                  }, {
                    n: "7+",
                    label: "Years of Excellence"
                  }]];
                  newMetrics[idx] = {
                    ...newMetrics[idx],
                    label: v
                  };
                  setState({
                    ...state,
                    servicesPage: {
                      ...state.servicesPage,
                      metrics: newMetrics
                    }
                  });
                } })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-b border-border/60 pb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Core Services List" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  setState({
                    ...state,
                    services: [...state.services, {
                      name: "New Service",
                      body: "Description of service."
                    }]
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Service" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: state.services.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newServices = state.services.filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    services: newServices
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Service Name", value: s.name, onChange: (v) => {
                  const newServices = [...state.services];
                  newServices[idx] = {
                    ...newServices[idx],
                    name: v
                  };
                  setState({
                    ...state,
                    services: newServices
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Service Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: s.body, onChange: (e) => {
                    const newServices = [...state.services];
                    newServices[idx] = {
                      ...newServices[idx],
                      body: e.target.value
                    };
                    setState({
                      ...state,
                      services: newServices
                    });
                  }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                ] })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Our Methodology (Workflow Steps)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newSteps = [...state.workflow?.steps || [], {
                    num: String((state.workflow?.steps?.length || 0) + 1).padStart(2, "0"),
                    title: "New Stage",
                    description: "Workflow stage description.",
                    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600&h=400"
                  }];
                  setState({
                    ...state,
                    workflow: {
                      ...state.workflow,
                      steps: newSteps
                    }
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Step" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Workflow Eyebrow", value: state.workflow?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  workflow: {
                    ...state.workflow,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Workflow Title", value: state.workflow?.title || "", onChange: (v) => setState({
                  ...state,
                  workflow: {
                    ...state.workflow,
                    title: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: (state.workflow?.steps || []).map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  const newSteps = (state.workflow?.steps || []).filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    workflow: {
                      ...state.workflow,
                      steps: newSteps
                    }
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Step Number (e.g. 01)", value: s.num, onChange: (v) => {
                    const newSteps = [...state.workflow?.steps || []];
                    newSteps[idx] = {
                      ...newSteps[idx],
                      num: v
                    };
                    setState({
                      ...state,
                      workflow: {
                        ...state.workflow,
                        steps: newSteps
                      }
                    });
                  } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Step Title", value: s.title, onChange: (v) => {
                    const newSteps = [...state.workflow?.steps || []];
                    newSteps[idx] = {
                      ...newSteps[idx],
                      title: v
                    };
                    setState({
                      ...state,
                      workflow: {
                        ...state.workflow,
                        steps: newSteps
                      }
                    });
                  } })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Step Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: s.description, onChange: (e) => {
                    const newSteps = [...state.workflow?.steps || []];
                    newSteps[idx] = {
                      ...newSteps[idx],
                      description: e.target.value
                    };
                    setState({
                      ...state,
                      workflow: {
                        ...state.workflow,
                        steps: newSteps
                      }
                    });
                  }, className: "w-full border border-border bg-surface/40 p-4 font-display text-sm outline-none focus:border-gold" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Step Illustration Image", value: s.image, onChange: (v) => {
                  const newSteps = [...state.workflow?.steps || []];
                  newSteps[idx] = {
                    ...newSteps[idx],
                    image: v
                  };
                  setState({
                    ...state,
                    workflow: {
                      ...state.workflow,
                      steps: newSteps
                    }
                  });
                } })
              ] }, idx)) })
            ] })
          ] }),
          activeTab === "contact" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Contact Page Configurations" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Cover Banner" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Eyebrow", value: state.contactPage?.cover?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  contactPage: {
                    ...state.contactPage,
                    cover: {
                      ...state.contactPage.cover,
                      eyebrow: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title (Normal)", value: state.contactPage?.cover?.titleNormal || "", onChange: (v) => setState({
                  ...state,
                  contactPage: {
                    ...state.contactPage,
                    cover: {
                      ...state.contactPage.cover,
                      titleNormal: v
                    }
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title (Italic)", value: state.contactPage?.cover?.titleItalic || "", onChange: (v) => setState({
                  ...state,
                  contactPage: {
                    ...state.contactPage,
                    cover: {
                      ...state.contactPage.cover,
                      titleItalic: v
                    }
                  }
                }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-border/60 pt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Form Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Enquiry Eyebrow", value: state.contactPage?.enquiryEyebrow || "", onChange: (v) => setState({
                  ...state,
                  contactPage: {
                    ...state.contactPage,
                    enquiryEyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Enquiry Title", value: state.contactPage?.enquiryTitle || "", onChange: (v) => setState({
                  ...state,
                  contactPage: {
                    ...state.contactPage,
                    enquiryTitle: v
                  }
                }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border-t border-border/60 pt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.1em] text-gold", children: "Interactive Map" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Map Pin Address Details", value: state.contactPage?.mapLabel || "", onChange: (v) => setState({
                ...state,
                contactPage: {
                  ...state.contactPage,
                  mapLabel: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 border-t border-border/60 pt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "FAQs & Accordions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  const newItems = [...state.faqs?.items || [], {
                    question: "New Question?",
                    answer: "Answer block detailing information."
                  }];
                  setState({
                    ...state,
                    faqs: {
                      ...state.faqs,
                      items: newItems
                    }
                  });
                }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add FAQ" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "FAQ Section Eyebrow", value: state.faqs?.eyebrow || "", onChange: (v) => setState({
                  ...state,
                  faqs: {
                    ...state.faqs,
                    eyebrow: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "FAQ Title", value: state.faqs?.title || "", onChange: (v) => setState({
                  ...state,
                  faqs: {
                    ...state.faqs,
                    title: v
                  }
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "FAQ Description", value: state.faqs?.description || "", onChange: (v) => setState({
                  ...state,
                  faqs: {
                    ...state.faqs,
                    description: v
                  }
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 mt-4", children: (state.faqs?.items || []).map((faq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  const newItems = (state.faqs?.items || []).filter((_, i) => i !== idx);
                  setState({
                    ...state,
                    faqs: {
                      ...state.faqs,
                      items: newItems
                    }
                  });
                }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Question text", value: faq.question, onChange: (v) => {
                  const newItems = [...state.faqs?.items || []];
                  newItems[idx] = {
                    ...newItems[idx],
                    question: v
                  };
                  setState({
                    ...state,
                    faqs: {
                      ...state.faqs,
                      items: newItems
                    }
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Answer text" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: faq.answer, onChange: (e) => {
                    const newItems = [...state.faqs?.items || []];
                    newItems[idx] = {
                      ...newItems[idx],
                      answer: e.target.value
                    };
                    setState({
                      ...state,
                      faqs: {
                        ...state.faqs,
                        items: newItems
                      }
                    });
                  }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                ] })
              ] }, idx)) })
            ] })
          ] }),
          activeTab === "nav" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Navigation Links Config" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                setState({
                  ...state,
                  nav: [...state.nav, {
                    label: "New Link",
                    to: "/contact"
                  }]
                });
              }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Link" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: state.nav.map((n, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                const newNav = state.nav.filter((_, i) => i !== idx);
                setState({
                  ...state,
                  nav: newNav
                });
              }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Link Label", value: n.label, onChange: (v) => {
                  const newNav = [...state.nav];
                  newNav[idx] = {
                    ...newNav[idx],
                    label: v
                  };
                  setState({
                    ...state,
                    nav: newNav
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Router Path (e.g. /about)", value: n.to, onChange: (v) => {
                  const newNav = [...state.nav];
                  newNav[idx] = {
                    ...newNav[idx],
                    to: v
                  };
                  setState({
                    ...state,
                    nav: newNav
                  });
                } })
              ] })
            ] }, idx)) })
          ] }),
          activeTab === "preloader" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Preloader Milestones" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                setState({
                  ...state,
                  preloader: {
                    ...state.preloader,
                    logs: [...state.preloader?.logs || [], {
                      threshold: 50,
                      text: "loading new milestone..."
                    }]
                  }
                });
              }, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Milestone" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: (state.preloader?.logs || []).map((l, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 bg-surface/35 space-y-4 relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                const newLogs = (state.preloader?.logs || []).filter((_, i) => i !== idx);
                setState({
                  ...state,
                  preloader: {
                    ...state.preloader,
                    logs: newLogs
                  }
                });
              }, className: "absolute right-4 top-4 text-xs font-mono text-red-400 hover:text-red-300", children: "Delete" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Threshold % (0 - 100)", value: String(l.threshold), onChange: (v) => {
                  const newLogs = [...state.preloader?.logs || []];
                  newLogs[idx] = {
                    ...newLogs[idx],
                    threshold: Number(v) || 0
                  };
                  setState({
                    ...state,
                    preloader: {
                      ...state.preloader,
                      logs: newLogs
                    }
                  });
                } }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Terminal Log Message", value: l.text, onChange: (v) => {
                  const newLogs = [...state.preloader?.logs || []];
                  newLogs[idx] = {
                    ...newLogs[idx],
                    text: v
                  };
                  setState({
                    ...state,
                    preloader: {
                      ...state.preloader,
                      logs: newLogs
                    }
                  });
                } }) })
              ] })
            ] }, idx)) })
          ] }),
          activeTab === "seo" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Search Engine Optimization (SEO) Meta" }),
            Object.entries({
              home: "Home Page (Index)",
              about: "About Page",
              services: "Core Services",
              projects: "Projects Index",
              contact: "Contact Page",
              blog: "Blog Page"
            }).map(([pageKey, pageLabel]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border border-border/40 p-6 bg-surface/10 rounded-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.15em] text-gold", children: pageLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Meta Title", value: state.seo?.[pageKey]?.title || "", onChange: (v) => {
                  const pageSeo = state.seo?.[pageKey] || {
                    title: "",
                    description: ""
                  };
                  setState({
                    ...state,
                    seo: {
                      ...state.seo,
                      [pageKey]: {
                        ...pageSeo,
                        title: v
                      }
                    }
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Meta Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: state.seo?.[pageKey]?.description || "", onChange: (e) => {
                    const pageSeo = state.seo?.[pageKey] || {
                      title: "",
                      description: ""
                    };
                    setState({
                      ...state,
                      seo: {
                        ...state.seo,
                        [pageKey]: {
                          ...pageSeo,
                          description: e.target.value
                        }
                      }
                    });
                  }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
                ] })
              ] })
            ] }, pageKey))
          ] }),
          activeTab === "blogs" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/60 pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Blog Posts Inventory" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                const newBlog = {
                  id: `blog-${Date.now()}`,
                  title: "New Blog Post",
                  slug: `new-blog-${Date.now()}`,
                  summary: "Summarize the article here.",
                  content: "Write the article body here using markdown or plain paragraphs.",
                  date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                  image: "https://images.unsplash.com/photo-1503387762-592dedb80256?auto=format&fit=crop&q=80&w=800&h=500",
                  author: state.company.name || "Meghana Builders"
                };
                setState({
                  ...state,
                  blogs: [...state.blogs || [], newBlog]
                });
                toast.success("New draft blog post added to local state. Don't forget to Save.");
              }, className: "border border-gold px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-background transition-colors", children: "+ Add Blog Post" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: (state.blogs || []).map((blog, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 bg-surface/10 space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/40 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
                  "Post #",
                  idx + 1
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  if (confirm(`Are you sure you want to delete "${blog.title}"?`)) {
                    setState({
                      ...state,
                      blogs: state.blogs.filter((b) => b.id !== blog.id)
                    });
                    toast.info("Blog post removed from local state.");
                  }
                }, className: "text-xs font-mono text-red-400 hover:text-red-300", children: "Delete Article" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Title", value: blog.title, onChange: (v) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    title: v
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "URL Slug", value: blog.slug, onChange: (v) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    slug: v.toLowerCase().replace(/[^a-z0-9-_]/g, "")
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                } })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Author", value: blog.author, onChange: (v) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    author: v
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Date (YYYY-MM-DD)", value: blog.date, onChange: (v) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    date: v
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Cover Image", value: blog.image, onChange: (v) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    image: v
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                } })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Post Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 2, value: blog.summary, onChange: (e) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    summary: e.target.value
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                }, className: "w-full border border-border bg-surface/40 p-3 font-display text-sm outline-none focus:border-gold" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: "Article Body (Markdown / Plain Text)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 8, value: blog.content, onChange: (e) => {
                  const updated = [...state.blogs];
                  updated[idx] = {
                    ...blog,
                    content: e.target.value
                  };
                  setState({
                    ...state,
                    blogs: updated
                  });
                }, className: "w-full border border-border bg-surface/40 p-4 font-mono text-sm outline-none focus:border-gold", placeholder: "Use double return (\\n\\n) to demarcate paragraphs." })
              ] })
            ] }, blog.id || blog.slug)) })
          ] }),
          activeTab === "footer" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-h-[80vh] overflow-y-auto pr-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Footer Configuration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Footer Heading Title", value: state.footer?.title || "Let's build something", onChange: (v) => setState({
                ...state,
                footer: {
                  ...state.footer || {},
                  title: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Footer Heading Italicized Part", value: state.footer?.italicTitle || "that outlasts us.", onChange: (v) => setState({
                ...state,
                footer: {
                  ...state.footer || {},
                  italicTitle: v
                }
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Copyright Text", value: state.footer?.copyrightText || "", onChange: (v) => setState({
                ...state,
                footer: {
                  ...state.footer || {},
                  copyrightText: v
                }
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Credit Text", value: state.footer?.creditText || "", onChange: (v) => setState({
                ...state,
                footer: {
                  ...state.footer || {},
                  creditText: v
                }
              }) })
            ] })
          ] }),
          activeTab === "enquiries" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/60 pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Form Enquiries" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
                Object.keys(enquiries).length,
                " submission",
                Object.keys(enquiries).length !== 1 ? "s" : ""
              ] })
            ] }),
            Object.keys(enquiries).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-48 items-center justify-center border border-dashed border-border/60 bg-surface/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground text-center", children: [
              "No enquiries yet.",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "Submissions from the contact form will appear here."
            ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 max-h-[75vh] overflow-y-auto pr-2", children: Object.entries(enquiries).sort(([, a], [, b]) => (b.timestamp || 0) - (a.timestamp || 0)).map(([key, enq]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group border border-border/80 bg-surface/20 p-6 backdrop-blur", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-[2px] bg-gold/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg", children: enq.name || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1", children: enq.timestamp ? new Date(enq.timestamp).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  }) : "No timestamp" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
                  if (window.confirm("Delete this enquiry permanently?")) {
                    await remove(ref(database, `enquiries/${key}`));
                    toast.success("Enquiry deleted.");
                  }
                }, title: "Delete enquiry", className: "flex h-8 w-8 items-center justify-center border border-border text-muted-foreground opacity-0 group-hover:opacity-100 hover:border-red-500 hover:text-red-500 transition-all", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" }) }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-3 text-sm", children: [{
                label: "Email",
                value: enq.email
              }, {
                label: "Phone",
                value: enq.phone || "Not provided"
              }, {
                label: "Project Type",
                value: enq.projectType || "Not specified"
              }].map(({
                label,
                value
              }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-gold mb-1", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: value })
              ] }, label)) }),
              enq.message && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border-t border-border/40 pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-gold mb-2", children: "Message" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: enq.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-4", children: [
                enq.email && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${enq.email}?subject=Re: Your enquiry — Meghana Builders`, className: "flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" })
                  ] }),
                  "Reply Email"
                ] }),
                enq.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/${enq.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${enq.name || ""}, thank you for reaching out to Meghana Builders. We have received your enquiry and will get back to you shortly.`)}`, target: "_blank", rel: "noreferrer", className: "flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground hover:text-green-500 transition-colors", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" }) }),
                  "WhatsApp Reply"
                ] })
              ] })
            ] }, key)) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function FormInput({
  label,
  value,
  onChange,
  placeholder = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value, onChange: (e) => onChange(e.target.value), placeholder, className: "w-full border border-border bg-surface/40 px-4 py-3 font-display text-base outline-none focus:border-gold transition-colors" })
  ] });
}
function RangeInput({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-gold", children: [
        value,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", min, max, step, value, onChange: (e) => onChange(Number(e.target.value)), className: "w-full h-1 bg-surface-elevated rounded-lg appearance-none cursor-pointer accent-gold" })
  ] });
}
function resizeImage(file, maxWidth = 2560, maxHeight = 2560) {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) {
      resolve(file);
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width <= maxWidth && height <= maxHeight) {
          resolve(file);
          return;
        }
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round(height * maxWidth / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round(width * maxHeight / height);
            height = maxHeight;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          if (blob) {
            const resizedFile = new File([blob], file.name, {
              type: file.type,
              lastModified: Date.now()
            });
            resolve(resizedFile);
          } else {
            resolve(file);
          }
        }, file.type, 0.85);
      };
      img.onerror = () => resolve(file);
      img.src = event.target?.result;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}
function MediaUpload({
  label,
  value,
  onChange,
  accept = "image/*,video/*,application/pdf"
}) {
  const [sourceType, setSourceType] = reactExports.useState("link");
  const [uploading, setUploading] = reactExports.useState(false);
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const processedFile = await resizeImage(file, 2560, 2560);
      const auth = await getImageKitAuthSignature();
      const formData = new FormData();
      formData.append("file", processedFile);
      formData.append("fileName", file.name);
      formData.append("publicKey", imageKitConfig.publicKey);
      formData.append("signature", auth.signature);
      formData.append("expire", String(auth.expire));
      formData.append("token", auth.token);
      const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
        method: "POST",
        body: formData
      });
      if (!response.ok) {
        throw new Error("Upload request failed.");
      }
      const result = await response.json();
      onChange(result.url);
      toast.success("File uploaded successfully.");
      setSourceType("link");
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload file. Please verify settings.");
    } finally {
      setUploading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 border border-border/40 p-4 bg-surface/10 rounded-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSourceType("link"), className: `font-mono text-[9px] uppercase tracking-[0.15em] pb-0.5 border-b ${sourceType === "link" ? "border-gold text-gold" : "border-transparent text-muted-foreground"}`, children: "URL Link" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSourceType("device"), className: `font-mono text-[9px] uppercase tracking-[0.15em] pb-0.5 border-b ${sourceType === "device" ? "border-gold text-gold" : "border-transparent text-muted-foreground"}`, children: "From Device" })
      ] })
    ] }),
    sourceType === "link" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value, onChange: (e) => onChange(e.target.value), placeholder: "Paste media path / URL (e.g. hero-tower.jpg)", className: "flex-1 border border-border bg-surface/40 px-4 py-3 font-display text-sm outline-none focus:border-gold transition-colors" }),
      value && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: value, target: "_blank", rel: "noreferrer", className: "text-xs font-mono text-gold hover:underline", children: "Preview" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-dashed border-border/60 p-6 text-center bg-surface/20 relative", children: uploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-6 animate-spin rounded-full border-2 border-gold border-t-transparent mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] uppercase tracking-[0.2em] text-gold", children: "Uploading..." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Select a file to upload directly to ImageKit." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept, onChange: handleFileUpload, className: "mx-auto block text-xs font-mono text-gold cursor-pointer" })
    ] }) })
  ] });
}
function ProjectsEditor({
  projects,
  onChange
}) {
  const [selectedIdx, setSelectedIdx] = reactExports.useState(null);
  const handleDelete = (idx) => {
    if (confirm("Are you sure you want to remove this project?")) {
      const filtered = projects.filter((_, i) => i !== idx);
      onChange(filtered);
      if (selectedIdx === idx) setSelectedIdx(null);
    }
  };
  const handleAddProject = () => {
    const newProject = {
      slug: "new-project-" + Date.now().toString().slice(-4),
      name: "New Project Landmark",
      category: "Residential",
      status: "Upcoming",
      location: "Hyderabad",
      year: (/* @__PURE__ */ new Date()).getFullYear().toString(),
      image: "project-luxury-heights.jpg",
      description: "Project narrative description details here.",
      highlights: ["Highlight line 1", "Highlight line 2"],
      amenities: ["Amenity 1", "Amenity 2"]
    };
    onChange([...projects, newProject]);
    setSelectedIdx(projects.length);
  };
  const current = selectedIdx !== null ? projects[selectedIdx] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/60 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Projects Inventory" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleAddProject, className: "border border-blue-600 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-500 hover:bg-blue-600 hover:text-white transition-colors", children: "+ Add Project" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 lg:grid-cols-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-4 border-r border-border/40 pr-6 space-y-2 max-h-[600px] overflow-y-auto", children: projects.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex justify-between items-center p-3 cursor-pointer transition-colors border ${selectedIdx === idx ? "bg-surface/60 border-blue-600/60" : "bg-surface/20 border-transparent hover:bg-surface/40"}`, onClick: () => setSelectedIdx(idx), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm truncate max-w-[150px]", children: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground", children: [
            p.category,
            " · ",
            p.status
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
          e.stopPropagation();
          handleDelete(idx);
        }, className: "text-[10px] font-mono text-red-400 hover:text-red-300 ml-2", children: "✕" })
      ] }, idx)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-8", children: current ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Project Title", value: current.name, onChange: (v) => {
            const newProj = [...projects];
            newProj[selectedIdx] = {
              ...current,
              name: v
            };
            onChange(newProj);
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Database Slug (Unique ID, e.g. luxury-heights)", value: current.slug, onChange: (v) => {
            const newProj = [...projects];
            newProj[selectedIdx] = {
              ...current,
              slug: v
            };
            onChange(newProj);
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: current.category, onChange: (e) => {
              const newProj = [...projects];
              newProj[selectedIdx] = {
                ...current,
                category: e.target.value
              };
              onChange(newProj);
            }, className: "w-full border border-border bg-surface/40 px-4 py-3 font-display text-sm outline-none focus:border-gold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Residential", children: "Residential" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Commercial", children: "Commercial" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Government", children: "Government" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Interiors", children: "Interiors" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: current.status, onChange: (e) => {
              const newProj = [...projects];
              newProj[selectedIdx] = {
                ...current,
                status: e.target.value
              };
              onChange(newProj);
            }, className: "w-full border border-border bg-surface/40 px-4 py-3 font-display text-sm outline-none focus:border-gold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Completed", children: "Completed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Ongoing", children: "Ongoing" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Upcoming", children: "Upcoming" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Year / Period", value: current.year, onChange: (v) => {
            const newProj = [...projects];
            newProj[selectedIdx] = {
              ...current,
              year: v
            };
            onChange(newProj);
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormInput, { label: "Location Description", value: current.location, onChange: (v) => {
          const newProj = [...projects];
          newProj[selectedIdx] = {
            ...current,
            location: v
          };
          onChange(newProj);
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MediaUpload, { label: "Project Showcase Cover Image", value: current.image, onChange: (v) => {
          const newProj = [...projects];
          newProj[selectedIdx] = {
            ...current,
            image: v
          };
          onChange(newProj);
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Project Narrative Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: current.description, onChange: (e) => {
            const newProj = [...projects];
            newProj[selectedIdx] = {
              ...current,
              description: e.target.value
            };
            onChange(newProj);
          }, className: "w-full border border-border bg-surface/40 p-4 font-display text-sm outline-none focus:border-gold" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Highlights (One per line)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: current.highlights.join("\n"), onChange: (e) => {
              const newProj = [...projects];
              newProj[selectedIdx] = {
                ...current,
                highlights: e.target.value.split("\n")
              };
              onChange(newProj);
            }, className: "w-full border border-border bg-surface/40 p-4 font-mono text-xs outline-none focus:border-gold" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Amenities (One per line)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: current.amenities.join("\n"), onChange: (e) => {
              const newProj = [...projects];
              newProj[selectedIdx] = {
                ...current,
                amenities: e.target.value.split("\n")
              };
              onChange(newProj);
            }, className: "w-full border border-border bg-surface/40 p-4 font-mono text-xs outline-none focus:border-gold" })
          ] })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-96 flex items-center justify-center border border-dashed border-border/60 bg-surface/10 rounded-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground text-center", children: "Select a project from the panel to edit details." }) }) })
    ] })
  ] });
}
export {
  AdminDashboard as component
};

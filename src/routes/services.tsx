import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { useContent, defaultContent } from "@/lib/contentContext";
import { PageSkeleton } from "@/components/PageSkeleton";
import { Reveal, RevealText } from "@/components/Reveal";
import { WorkflowSection } from "@/components/WorkflowSection";
import { CtaBlock } from "@/components/CtaBlock";
import { database } from "@/lib/firebase";
import { ref, get } from "firebase/database";

export const Route = createFileRoute("/services")({
  loader: async () => {
    try {
      const snapshot = await get(ref(database, "siteContent"));
      const dbData = snapshot.val();
      return { seo: dbData?.seo || defaultContent.seo };
    } catch (e) {
      return { seo: defaultContent.seo };
    }
  },
  head: ({ loaderData }) => {
    const seo = loaderData?.seo || defaultContent.seo;
    return {
      meta: [
        { title: seo.services.title },
        { name: "description", content: seo.services.description },
        { property: "og:title", content: seo.services.title },
        { property: "og:description", content: seo.services.description },
      ],
    };
  },
  component: ServicesPage,
});

// Unique SVG icons for each service
const SERVICE_ICONS = [
  // Specialized Construction
  <svg key="1" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="1"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="17"/><line x1="9.5" y1="14.5" x2="14.5" y2="14.5"/>
  </svg>,
  // Government Projects
  <svg key="2" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11"/>
  </svg>,
  // Civil Engineering
  <svg key="3" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12h20M12 2v20M17 7l-5 5-5-5M7 17l5-5 5 5"/>
  </svg>,
  // Renovation & Interiors
  <svg key="4" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
  </svg>,
  // Architectural Design
  <svg key="5" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>,
  // Structural Engineering
  <svg key="6" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
  </svg>,
  // Project Management
  <svg key="7" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>,
  // Vastu Consultation
  <svg key="8" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
  </svg>,
  // Joint Ventures
  <svg key="9" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>,
];

// Unique gradient accent per card
const ACCENTS = [
  "from-blue-500/10 to-transparent",
  "from-amber-500/10 to-transparent",
  "from-emerald-500/10 to-transparent",
  "from-rose-500/10 to-transparent",
  "from-violet-500/10 to-transparent",
  "from-cyan-500/10 to-transparent",
  "from-orange-500/10 to-transparent",
  "from-teal-500/10 to-transparent",
  "from-indigo-500/10 to-transparent",
];

const ICON_COLORS = [
  "text-blue-400",
  "text-amber-400",
  "text-emerald-400",
  "text-rose-400",
  "text-violet-400",
  "text-cyan-400",
  "text-orange-400",
  "text-teal-400",
  "text-indigo-400",
];

// Tilt card with mouse tracking
function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [6, -6]);
  const rotateY = useTransform(x, [-60, 60], [-6, 6]);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ServiceCard({
  service,
  index,
  isActive,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  service: { name: string; body: string };
  index: number;
  isActive: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const accent = ACCENTS[index % ACCENTS.length];
  const iconColor = ICON_COLORS[index % ICON_COLORS.length];
  const icon = SERVICE_ICONS[index % SERVICE_ICONS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-30px" }}
      transition={{ duration: 0.38, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard className="h-full perspective-1000">
        <motion.button
          type="button"
          onClick={onClick}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          animate={{ borderColor: isActive ? "oklch(0.78 0.13 78)" : "transparent" }}
          transition={{ duration: 0.25 }}
          className={`group relative w-full text-left overflow-hidden border border-border bg-background transition-all duration-300 hover:border-border/60 focus:outline-none ${
            isActive ? "!border-gold" : ""
          }`}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Gradient wash on hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

          {/* Active gold top bar */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gold"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isActive ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            style={{ originX: 0 }}
          />

          <div className="relative p-8 lg:p-10">
            {/* Number + Icon row */}
            <div className="flex items-start justify-between mb-8">
              <span className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground/50">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${iconColor}`}>
                {icon}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-display text-xl lg:text-2xl tracking-tight text-foreground group-hover:text-foreground transition-colors">
              {service.name}
            </h3>

            {/* Expandable body */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {service.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Collapsed preview line (non-active) */}
            {!isActive && (
              <p className="mt-3 text-xs text-muted-foreground/60 line-clamp-1">
                {service.body}
              </p>
            )}

            {/* CTA row */}
            <div className="mt-8 flex items-center justify-between">
              <motion.div
                animate={{ x: isActive ? 0 : -4, opacity: isActive ? 1 : 0 }}
                className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-gold"
              >
                <Link to="/contact" className="hover:underline">Enquire now</Link>
                <span>→</span>
              </motion.div>

              <motion.div
                animate={{ rotate: isActive ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className="flex h-8 w-8 items-center justify-center border border-border text-muted-foreground group-hover:border-gold group-hover:text-gold transition-colors"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round"/>
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.button>
      </TiltCard>
    </motion.div>
  );
}

function ServicesPage() {
  const { content, loading } = useContent();
  const { services, servicesPage, whyUs } = content;
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const toggle = (i: number) => setActiveIdx((prev) => (prev === i ? null : i));

  if (loading) return <PageSkeleton />;

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative flex min-h-[50vh] items-end overflow-hidden border-b border-border pb-10 pt-28 lg:pb-14 lg:pt-40">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        {/* Animated diagonal accent lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-gold/10"
              style={{ width: "140%", left: "-20%", top: `${15 + i * 18}%`, rotate: -8 }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
        <div className="relative mx-auto w-full max-w-[1600px] px-6 lg:px-12">
          <Reveal direction="down" duration={0.6}>
            <p className="text-eyebrow">{servicesPage.eyebrow}</p>
          </Reveal>
          <h1 className="mt-5 max-w-5xl text-display-xl text-balance">
            <RevealText text={servicesPage.titleFirst || ""} />{" "}
            {servicesPage.titleItalic && (
              <span className="italic text-gold">
                <RevealText text={servicesPage.titleItalic} delay={0.3} />
              </span>
            )}
          </h1>
          {servicesPage.description && (
            <Reveal delay={0.4} duration={0.6}>
              <p className="mt-6 max-w-xl text-muted-foreground text-pretty lg:text-lg">
                {servicesPage.description}
              </p>
            </Reveal>
          )}
          {/* Quick stat pills */}
          <Reveal delay={0.55} duration={0.5}>
            <div className="mt-10 flex flex-wrap gap-3">
              {(servicesPage.metrics || [
                { n: "9+", label: "Specialisations" },
                { n: "50+", label: "Projects Delivered" },
                { n: "7+", label: "Years of Excellence" },
              ]).map(({ n, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 border border-border/60 bg-surface/30 px-5 py-2.5 backdrop-blur"
                >
                  <span className="font-mono text-lg text-gold">{n}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Service Cards Grid ── */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          {/* Section label */}
          <Reveal duration={0.4}>
            <div className="mb-10 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Click a card to explore
              </p>
              <div className="h-px flex-1 bg-border" />
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard
                key={s.name}
                service={s}
                index={i}
                isActive={activeIdx === i}
                onClick={() => toggle(i)}
                onMouseEnter={() => setActiveIdx(i)}
                onMouseLeave={() => setActiveIdx(null)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Horizontal scrolling feature strip ── */}
      <section className="border-y border-border/40 bg-surface/30 py-10 overflow-hidden">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          {[...services, ...services].map((s, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/50 shrink-0"
            >
              <span className="h-px w-6 bg-gold/40 inline-block" />
              {s.name}
            </span>
          ))}
        </motion.div>
      </section>

      {/* ── Why choose us – horizontal tiles ── */}
      <section className="py-10 lg:py-14 border-b border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          <Reveal duration={0.4}>
            <p className="text-eyebrow mb-8">Why work with us</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-20px" }}
                transition={{ duration: 0.36, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group border border-border bg-surface/20 p-7 transition-colors hover:bg-surface hover:border-gold/40"
              >
                <span className="font-mono text-xs text-blue-500">{item.num}</span>
                <h4 className="mt-4 font-display text-lg">{item.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WorkflowSection />
      <CtaBlock />
    </>
  );
}

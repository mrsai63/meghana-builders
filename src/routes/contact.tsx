import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useContent, defaultContent } from "@/lib/contentContext";
import { PageSkeleton } from "@/components/PageSkeleton";
import { Reveal, RevealText } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InteractiveMap } from "@/components/InteractiveMap";
import { database } from "@/lib/firebase";
import { ref, push, set, serverTimestamp, get } from "firebase/database";

export const Route = createFileRoute("/contact")({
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
        { title: seo.contact.title },
        { name: "description", content: seo.contact.description },
        { property: "og:title", content: seo.contact.title },
        { property: "og:description", content: seo.contact.description },
      ],
    };
  },
  component: ContactPage,
});

const PROJECT_TYPES = [
  "Residential Villa",
  "Apartment Complex",
  "Commercial Space",
  "Interior Design",
  "Renovation",
  "Other",
];

function FloatingField({
  label,
  name,
  type = "text",
  required = true,
  disabled = false,
  value,
  onChange,
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  value: string;
  onChange: (v: string) => void;
  maxLength?: number;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  const isActive = focused || hasValue;

  return (
    <div className="relative">
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none font-mono uppercase tracking-[0.18em] ${
          isActive
            ? "top-0 text-[9px] text-gold"
            : "top-4 text-xs text-muted-foreground"
        }`}
      >
        {label}
        {required && <span className="ml-0.5 text-gold">*</span>}
      </label>
      <input
        type={type}
        required={required}
        disabled={disabled}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full border-0 border-b border-border bg-transparent pt-6 pb-2 font-display text-xl text-foreground outline-none transition-all duration-300 disabled:opacity-50 focus:border-gold lg:text-2xl"
      />
      {/* animated underline */}
      <div
        className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ${
          focused ? "w-full" : "w-0"
        }`}
      />
      {maxLength && (
        <span className="absolute right-0 bottom-2 font-mono text-[9px] text-muted-foreground/50">
          {value.length}/{maxLength}
        </span>
      )}
    </div>
  );
}

function FloatingTextarea({
  label,
  disabled,
  value,
  onChange,
}: {
  label: string;
  disabled: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  const isActive = focused || hasValue;

  return (
    <div className="relative">
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none font-mono uppercase tracking-[0.18em] ${
          isActive
            ? "top-0 text-[9px] text-gold"
            : "top-4 text-xs text-muted-foreground"
        }`}
      >
        Tell us about your project
        <span className="ml-0.5 text-gold">*</span>
      </label>
      <textarea
        required
        disabled={disabled}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full resize-none border-0 border-b border-border bg-transparent pt-6 pb-2 font-display text-xl text-foreground outline-none transition-all duration-300 disabled:opacity-50 focus:border-gold lg:text-2xl"
      />
      <div
        className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ${
          focused ? "w-full" : "w-0"
        }`}
      />
      <span className="absolute right-0 bottom-2 font-mono text-[9px] text-muted-foreground/50">
        {value.length} chars
      </span>
    </div>
  );
}

function ContactPage() {
  const { content, loading: contentLoading } = useContent();
  const { company, contactPage } = content;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  if (contentLoading) return <PageSkeleton />;

  const setField = (k: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // ── WhatsApp notification to business number ──
      const BUSINESS_PHONE = "917096666669"; // +91 7096666669 without leading +
      const waText = [
        `📬 *New Enquiry — Meghana Builders Website*`,
        ``,
        `*Name:* ${form.name}`,
        `*Email:* ${form.email}`,
        `*Phone:* ${form.phone || "Not provided"}`,
        `*Project Type:* ${form.projectType || "Not specified"}`,
        ``,
        `*Message:*`,
        form.message,
      ].join("\n");
      window.open(
        `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(waText)}`,
        "_blank",
        "noopener,noreferrer"
      );

      const enquiriesRef = ref(database, "siteContent/enquiries");
      const newRef = push(enquiriesRef);
      await set(newRef, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        projectType: form.projectType,
        message: form.message,
        timestamp: serverTimestamp(),
      });

      setSent(true);
      toast.success("Message received — WhatsApp notification sent. We'll be in touch within 24 hours.");
      setForm({ name: "", email: "", phone: "", projectType: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const progress = [form.name, form.email, form.message].filter(Boolean).length;
  const progressPct = Math.round((progress / 3) * 100);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[42vh] items-end overflow-hidden border-b border-border pb-10 pt-28 lg:pb-14 lg:pt-40">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 lg:px-12">
          <Reveal>
            <p className="text-eyebrow">{contactPage.cover.eyebrow}</p>
          </Reveal>
          <h1 className="mt-5 text-display-xl text-balance">
            <RevealText text={contactPage.cover.titleNormal || ""} />{" "}
            {contactPage.cover.titleItalic && (
              <span className="italic text-gold">
                <RevealText text={contactPage.cover.titleItalic} delay={0.2} />
              </span>
            )}
          </h1>
        </div>
      </section>

      {/* Main */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12">

          {/* ── LEFT: contact info + map ── */}
          <div className="space-y-5 lg:col-span-5">

            {/* Info cards */}
            {[
              {
                icon: "📍",
                label: "Studio",
                lines: [company.address.line1, company.address.line2],
                href: null,
              },
              {
                icon: "📞",
                label: "Phone & WhatsApp",
                lines: [company.phone],
                href: `tel:${company.phone}`,
              },
              {
                icon: "✉️",
                label: "Email",
                lines: [company.email],
                href: `mailto:${company.email}`,
              },
            ].map((card, i) => (
              <Reveal key={card.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="group relative overflow-hidden border border-border bg-surface/40 p-7 backdrop-blur transition-colors hover:bg-surface hover:border-gold/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl leading-none mt-0.5">{card.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-2">
                        {card.label}
                      </p>
                      {card.lines.map((l) =>
                        card.href ? (
                          <a
                            key={l}
                            href={card.href}
                            className="block font-display text-lg text-foreground hover:text-gold transition-colors lg:text-xl"
                          >
                            {l}
                          </a>
                        ) : (
                          <p key={l} className="font-display text-lg lg:text-xl">
                            {l}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                  {/* slide-in gold line */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                </motion.div>
              </Reveal>
            ))}

            {/* Social row */}
            <Reveal delay={0.3}>
              <div className="border border-border bg-surface/40 p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-4">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {[
                    { label: "Instagram", href: "#", svg: <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M6.5 6.5h11A1.5 1.5 0 0 1 19 8v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16V8A1.5 1.5 0 0 1 6.5 6.5z" /> },
                    { label: "LinkedIn", href: "#", svg: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></> },
                    { label: "YouTube", href: "#", svg: <><path d="M22.54 6.42A2.78 2.78 0 0 0 20.6 4.47C18.88 4 12 4 12 4s-6.88 0-8.6.47A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.53C5.12 20 12 20 12 20s6.88 0 8.6-.47a2.78 2.78 0 0 0 1.94-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></> },
                  ].map(({ label, href, svg }) => (
                    <a
                      key={label}
                      href={href}
                      title={label}
                      className="flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        {svg}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Map — Interactive Leaflet Map */}
            <Reveal delay={0.4}>
              <motion.div
                className="relative overflow-hidden border border-border bg-surface group"
                style={{ aspectRatio: "4/3" }}
                whileHover={{ scale: 1.015 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              >
                <InteractiveMap company={company} />

                {/* Floating address card – glassmorphism */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 border border-border/60 bg-background/70 backdrop-blur-xl px-5 py-4 shadow-2xl sm:right-auto sm:max-w-[340px]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 22s8-9 8-14a8 8 0 1 0-16 0c0 5 8 14 8 14z" />
                        <circle cx="12" cy="8" r="2.5" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-gold mb-1">
                        Our Studio
                      </p>
                      <p className="text-xs leading-relaxed text-foreground/80 truncate">
                        {company.address.line1}
                      </p>
                      <p className="text-xs leading-relaxed text-foreground/80 truncate">
                        {company.address.line2}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.line1 + ", " + company.address.line2)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 grid h-9 w-9 place-items-center border border-gold/40 text-gold transition-all duration-300 hover:bg-gold hover:text-background hover:scale-110 hover:shadow-[0_0_14px_oklch(0.78_0.13_78_/_0.3)]"
                    title="Get Directions"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </motion.div>

                {/* Top-right 'View on Maps' tag */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.line1 + ", " + company.address.line2)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 z-20 flex items-center gap-1.5 border border-border/50 bg-background/60 backdrop-blur-md px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground transition-all duration-300 hover:text-gold hover:border-gold/40 opacity-0 group-hover:opacity-100"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  View on Maps
                </a>

                {/* Subtle animated corner accents */}
                <div className="absolute top-0 left-0 h-8 w-px bg-gradient-to-b from-gold/60 to-transparent transition-all duration-500 group-hover:h-14" />
                <div className="absolute top-0 left-0 w-8 h-px bg-gradient-to-r from-gold/60 to-transparent transition-all duration-500 group-hover:w-14" />
                <div className="absolute bottom-0 right-0 h-8 w-px bg-gradient-to-t from-gold/60 to-transparent transition-all duration-500 group-hover:h-14" />
                <div className="absolute bottom-0 right-0 w-8 h-px bg-gradient-to-l from-gold/60 to-transparent transition-all duration-500 group-hover:w-14" />
              </motion.div>
            </Reveal>
          </div>

          {/* ── RIGHT: Form ── */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-eyebrow">{contactPage.enquiryEyebrow}</p>
              <h2 className="mt-5 text-display-md">{contactPage.enquiryTitle}</h2>
            </Reveal>

            {/* Progress bar */}
            <Reveal delay={0.1}>
              <div className="mt-8 mb-2 flex items-center gap-3">
                <div className="flex-1 h-px bg-border overflow-hidden relative">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                  {progressPct}% complete
                </span>
              </div>
            </Reveal>

            <form ref={formRef} onSubmit={submit} className="mt-8 space-y-8">

              {/* Floating input fields */}
              {[
                { name: "name" as const, label: "Your name", type: "text", required: true },
                { name: "email" as const, label: "Email address", type: "email", required: true },
                { name: "phone" as const, label: "Phone (optional)", type: "tel", required: false },
              ].map((f, i) => (
                <motion.div
                  key={f.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                >
                  <FloatingField
                    label={f.label}
                    name={f.name}
                    type={f.type}
                    required={f.required}
                    disabled={loading}
                    value={form[f.name]}
                    onChange={setField(f.name)}
                  />
                </motion.div>
              ))}

              {/* Project type chips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.28 }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Project type
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      disabled={loading}
                      onClick={() =>
                        setField("projectType")(form.projectType === t ? "" : t)
                      }
                      className={`border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-300 ${
                        form.projectType === t
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.36 }}
              >
                <FloatingTextarea
                  label="Tell us about your project"
                  disabled={loading}
                  value={form.message}
                  onChange={setField("message")}
                />
              </motion.div>

              {/* Submit */}
              <motion.div
                className="pt-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.44 }}
              >
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 text-gold font-mono text-sm uppercase tracking-widest"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Message sent — we'll reply within 24 hours
                    </motion.div>
                  ) : (
                    <motion.button
                      key="btn"
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative overflow-hidden border border-foreground bg-transparent px-10 py-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground transition-colors duration-500 hover:text-background disabled:opacity-50"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" />
                      <span className="relative flex items-center gap-3">
                        {loading ? (
                          <>
                            <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 12a9 9 0 1 1-6.219-8.56" strokeLinecap="round" />
                            </svg>
                            Sending…
                          </>
                        ) : (
                          <>
                            Send message
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </>
                        )}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>

            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqAccordion />
    </>
  );
}

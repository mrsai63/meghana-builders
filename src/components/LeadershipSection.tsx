import { motion } from "framer-motion";
import { Reveal, RevealText } from "./Reveal";
import { useContent } from "@/lib/contentContext";
import { ikUrl } from "@/lib/imagekit";

export function LeadershipSection() {
  const { content } = useContent();
  const { leaders } = content;

  if (!leaders || leaders.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-12 lg:py-16 border-t border-border/60">
      <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
      
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="max-w-2xl mb-16 lg:mb-24">
          <Reveal>
            <p className="text-eyebrow">The Leadership</p>
          </Reveal>
          <h2 className="mt-6 text-display-md text-balance">
            <RevealText text="Obsessives behind the structures." />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 text-sm text-muted-foreground text-pretty max-w-xl">
              Our studio combines structural rigor with aesthetic innovation, led by builders committed to creating legacy landmarks.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              className="group relative border border-border/80 bg-surface/20 p-5 backdrop-blur hover:border-gold/30 transition-all duration-500"
            >
              {/* Leader Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={ikUrl(l.image, { quality: 80 })}
                  alt={l.name}
                  className="h-full w-full object-cover transition-all duration-700 ease-[0.7, 0, 0.2, 1] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
              </div>

              {/* Leader Meta */}
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">{l.role}</p>
                <h3 className="mt-2 font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-gold">{l.name}</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground text-pretty">
                  {l.bio}
                </p>
              </div>

              {/* Decorative accent dot */}
              <div className="absolute right-4 bottom-4 h-1 w-1 bg-border group-hover:bg-gold rounded-full transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

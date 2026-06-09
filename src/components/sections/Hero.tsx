import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/animations/CountUp";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Rocky Mountain landscape"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
      </div>

      <div className="container-x relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="max-w-3xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="label-eyebrow text-[color:var(--gold)] inline-block mb-5"
          >
            Durango, Colorado · Since 2008
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            className="font-display text-5xl md:text-7xl text-white font-bold leading-[1.05]"
          >
            Let's Find Your <span className="italic text-[color:var(--gold)]">Path Home.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="mt-6 text-lg md:text-xl text-white/85 max-w-xl"
          >
            Local mortgage experts helping Colorado families find the right financing from first home to forever home.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">Get Pre-Qualified</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[min(94%,72rem)] z-10"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
          <Stat value={500} suffix="+" label="Families Helped" />
          <Stat value={200} prefix="$" suffix="M+" label="Funded" />
          <Stat value={5} suffix="★" label="Star Rated" />
          <Stat value={100} suffix="%" label="In-House Processing" />
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ value, prefix, suffix, label }: { value: number; prefix?: string; suffix?: string; label: string }) {
  return (
    <div className="bg-primary/85 px-6 py-5 text-center">
      <div className="font-display text-3xl md:text-4xl text-[color:var(--gold)] font-bold">
        <CountUp to={value} prefix={prefix} suffix={suffix} />
      </div>
      <div className="text-xs md:text-sm text-white/80 mt-1">{label}</div>
    </div>
  );
}

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { FadeInView } from "@/components/animations/FadeInView";

const testimonials = [
  {
    quote: "PeakPath made our first home purchase feel almost easy. They explained every line, answered every late-night text, and closed two weeks early.",
    name: "Sarah & Marco Reyes",
    role: "First-time buyers · Durango",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  },
  {
    quote: "Refinanced and saved $410/month. The math was clear, the process took 19 days. I'll never use a big-box lender again.",
    name: "James Holloway",
    role: "Refinance · Mancos",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
  {
    quote: "We had a complicated self-employed file. Three lenders said no. PeakPath said 'let's figure it out' and we closed in 30 days.",
    name: "Priya Anand",
    role: "Bank-statement loan · Telluride",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
  },
  {
    quote: "Cash-out refi for our barn renovation. Local team, local appraiser, smooth signing at our kitchen table. 10/10.",
    name: "Tom & Linda Bauer",
    role: "Cash-out refinance · Pagosa Springs",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
];

const collage = testimonials.map((t) => t.img);

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[idx];

  return (
    <section className="py-24 bg-[color:var(--surface)]">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-accent">Customer love</span>
            <h2 className="font-display text-4xl md:text-5xl text-primary mt-3 leading-tight">
              Built on referrals, not ads.
            </h2>
          </div>
        </FadeInView>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <FadeInView direction="right">
            <div className="grid grid-cols-2 gap-3">
              {collage.map((src, i) => (
                <motion.img
                  key={src}
                  src={src}
                  alt=""
                  whileHover={{ scale: 1.04 }}
                  className={`rounded-2xl object-cover w-full h-48 md:h-56 ${i === idx ? "ring-4 ring-[color:var(--gold)]" : ""}`}
                />
              ))}
            </div>
          </FadeInView>

          <FadeInView direction="left">
            <div className="min-h-[260px] relative">
              <Quote className="absolute -top-4 -left-2 h-12 w-12 text-[color:var(--gold)]/30" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                    ))}
                  </div>
                  <p className="text-xl text-foreground leading-relaxed font-display italic">"{t.quote}"</p>
                  <div className="mt-5">
                    <div className="font-semibold text-primary">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex gap-3">
              <button onClick={prev} aria-label="Previous" className="grid place-items-center h-11 w-11 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={next} aria-label="Next" className="grid place-items-center h-11 w-11 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="ml-3 flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-2 bg-primary/25"}`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

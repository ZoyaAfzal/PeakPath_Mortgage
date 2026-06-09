import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Clock, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/animations/FadeInView";

const features = [
  {
    icon: Clock,
    title: "Instant Pre-Quals",
    desc: "Send your clients for same-day pre-qualification, even on weekends.",
  },
  {
    icon: BarChart3,
    title: "Live Loan Status",
    desc: "Real-time updates on every milestone from application to clear-to-close.",
  },
  {
    icon: Key,
    title: "Closing Certainty",
    desc: "Local processing and underwriting means we hit our dates, every time.",
  },
];

export function RealtorPortal() {
  return (
    <section id="realtor" className="py-24 bg-primary text-white overflow-hidden scroll-mt-20">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-[color:var(--gold)]">Partner with us</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 leading-tight">
              A portal built for <br /> Colorado's top agents.
            </h2>
          </div>
        </FadeInView>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <FadeInView direction="right">
            <p className="text-white/75 text-lg leading-relaxed">
              We know your reputation is on the line with every referral. That's why we built a workflow that prioritizes speed, transparency, and relentless communication.
            </p>

            <div className="mt-10 space-y-6">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="grid place-items-center h-10 w-10 rounded-lg bg-white/10 text-[color:var(--gold)] shrink-0">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-white">{f.title}</h3>
                    <p className="text-white/60 text-sm mt-1">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="accent" size="lg" className="group">
                Agent Login <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="heroOutline" size="lg">
                Partner Benefits
              </Button>
            </div>
          </FadeInView>

          <FadeInView direction="left" delay={0.2}>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-[color:var(--gold)] rounded-2xl translate-x-6 translate-y-6" />
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/8293768/pexels-photo-8293768.jpeg?w=800&q=80"
                  alt="Realtor portal dashboard"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              </div>
              
              {/* Decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-[color:var(--gold)] text-primary p-4 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <div className="text-xs font-bold uppercase tracking-wider">Fast Track</div>
                <div className="text-lg font-bold">24hr Turnaround</div>
              </motion.div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Award, HeartHandshake, ShieldCheck } from "lucide-react";
import { FadeInView } from "@/components/animations/FadeInView";

const items = [
  { icon: Award, title: "Unmatched Customer Service", desc: "From your first call to closing day, you'll work with the same team, no call centers, no handoffs." },
  { icon: ShieldCheck, title: "Exceptional Loans & Mortgages", desc: "Access conventional, FHA, VA, USDA, jumbo, and custom programs, all under one roof." },
  { icon: HeartHandshake, title: "Clients Come First", desc: "We're paid only when you close on the right loan, never the most expensive one. Always your advocate." },
];

export function Specialties() {
  return (
    <section className="py-24 bg-[color:var(--darksection)] text-white">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-[color:var(--gold)]">What sets us apart</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 text-white">Our Specialties</h2>
          </div>
        </FadeInView>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
            className="space-y-6"
          >
            {items.map((it) => (
              <motion.li
                key={it.title}
                variants={{ hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 4 }}
                className="group flex gap-5 p-6 rounded-2xl border border-white/10 hover:border-[color:var(--gold)]/50 hover:bg-white/5 transition-all"
              >
                <div className="grid place-items-center h-12 w-12 rounded-xl bg-white/5 text-white/85 group-hover:bg-[color:var(--gold)] group-hover:text-primary transition-all shrink-0">
                  <it.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white mb-1.5">{it.title}</h3>
                  <p className="text-white/65 leading-relaxed">{it.desc}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <FadeInView direction="left">
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-[color:var(--gold)] rounded-2xl translate-x-6 translate-y-6" />
              <img
                src="https://images.pexels.com/photos/7937688/pexels-photo-7937688.jpeg?w=900&q=80"
                alt="Family moving in"
                className="relative z-10 rounded-2xl w-full h-[520px] object-cover"
              />
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

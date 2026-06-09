import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { FadeInView } from "@/components/animations/FadeInView";

interface Crumb { label: string; to?: string }
interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  crumbs?: Crumb[];
}

export function PageHero({ eyebrow, title, subtitle, image, crumbs }: Props) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-primary text-white">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
        </>
      )}
      <div className="container-x relative z-10">
        {crumbs && (
          <nav className="flex items-center gap-1.5 text-xs text-white/70 mb-5">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {c.to ? <Link to={c.to} className="hover:text-[color:var(--gold)]">{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <FadeInView>
          {eyebrow && <span className="label-eyebrow text-[color:var(--gold)]">{eyebrow}</span>}
          <h1 className="font-display text-4xl md:text-6xl mt-3 leading-tight max-w-3xl">{title}</h1>
          {subtitle && <p className="mt-5 text-lg text-white/85 max-w-2xl">{subtitle}</p>}
        </FadeInView>
      </div>
    </section>
  );
}

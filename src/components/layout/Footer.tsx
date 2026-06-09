import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Mountain, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-[color:var(--footer)] text-white/85">
      <div className="container-x py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="grid place-items-center h-10 w-10 rounded-full bg-[color:var(--gold)] text-primary">
              <Mountain className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl text-white">PeakPath</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/60">Mortgage</div>
            </div>
          </div>
          <p className="text-sm text-white/65 mb-4">Every summit starts with a single step home.</p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[color:var(--gold)]" /> help@peakpathmortgage.com</li>
          </ul>
        </div>

        <div>
          <h4 className="label-eyebrow text-[color:var(--gold)] mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink to="/loan-types">Loan Types</FooterLink>
            <FooterLink to="/calculators">Calculators</FooterLink>
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/blog">Blog</FooterLink>
          </ul>
        </div>

        <div>
          <h4 className="label-eyebrow text-[color:var(--gold)] mb-4">Our Info</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink to="/about">About Us</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
            <FooterLink to="/purchase">Purchase</FooterLink>
            <FooterLink to="/refinance">Refinance</FooterLink>
            <FooterLink to="/refinance-cashout">Cash Out</FooterLink>
          </ul>
        </div>

        <div>
          <h4 className="label-eyebrow text-[color:var(--gold)] mb-4">Newsletter</h4>
          <p className="text-sm text-white/65 mb-3">Get monthly rate updates and home-buying tips.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <Input
              type="email"
              required
              placeholder="you@example.com"
              className="bg-white/10 border-white/15 text-white placeholder:text-white/50"
            />
            <Button type="submit" variant="gold" size="sm">Subscribe</Button>
          </form>
          <div className="flex gap-3 mt-5">
            <SocialIcon href="#"><Twitter className="h-4 w-4" /></SocialIcon>
            <SocialIcon href="#"><Facebook className="h-4 w-4" /></SocialIcon>
            <SocialIcon href="#"><Linkedin className="h-4 w-4" /></SocialIcon>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row gap-4 items-center justify-end text-xs text-white/55">
          <a 
            href="https://axistechgroup.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white/80 transition-colors"
          >
            Powered by AxisTechGroup
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-white/70 hover:text-[color:var(--gold)] transition-colors">{children}</Link>
    </li>
  );
}

function SocialIcon({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="grid place-items-center h-9 w-9 rounded-full bg-white/10 hover:bg-[color:var(--gold)] hover:text-primary transition-colors">
      {children}
    </a>
  );
}

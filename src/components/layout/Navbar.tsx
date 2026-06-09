import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Menu, Mountain } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetTrigger, SheetTitle,
} from "@/components/ui/sheet";
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem,
  NavigationMenuList, NavigationMenuTrigger, NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const loanTypes = [
  { label: "Conventional", to: "/loan-types/conventional" },
  { label: "FHA", to: "/loan-types/fha" },
  { label: "VA", to: "/loan-types/va" },
  { label: "USDA", to: "/loan-types/usda" },
  { label: "Jumbo", to: "/loan-types/jumbo" },
  { label: "Fixed Rate", to: "/loan-types/fixed-rate" },
  { label: "ARM", to: "/loan-types/arm" },
  { label: "HELOC", to: "/loan-types/heloc" },
];

const infoLinks = [
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "FAQ", to: "/faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all",
        scrolled ? "backdrop-blur-md bg-white/85 shadow-sm" : "bg-transparent",
      )}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.1 }}
            className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground"
          >
            <Mountain className="h-5 w-5" />
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className={cn("font-display text-xl font-bold", scrolled ? "text-primary" : "text-primary")}>PeakPath</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Mortgage</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <NavigationMenu>
            <NavigationMenuList>
              <NavLink to="/purchase">Purchase</NavLink>
              <NavLink to="/refinance">Refinance</NavLink>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Loan Types</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] grid-cols-2 gap-1 p-3">
                    {loanTypes.map((l) => (
                      <li key={l.to}>
                        <NavigationMenuLink asChild>
                          <Link to={l.to} className="block rounded-md px-3 py-2 hover:bg-secondary text-sm">{l.label}</Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavLink to="/calculators">Calculators</NavLink>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Info</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px] gap-1 p-3">
                    {infoLinks.map((l) => (
                      <li key={l.to}>
                        <NavigationMenuLink asChild>
                          <Link to={l.to} className="block rounded-md px-3 py-2 hover:bg-secondary text-sm">{l.label}</Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavLink to="/blog">Blog</NavLink>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="brandOutline" size="sm" asChild>
            <Link to="/" hash="realtor">Realtor Portal</Link>
          </Button>
          <Button variant="accent" size="sm" asChild>
            <Link to="/contact">Apply Now</Link>
          </Button>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button aria-label="Open menu" className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground">
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetTitle className="font-display text-xl text-primary mb-4">Menu</SheetTitle>
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                className="flex flex-col gap-1"
              >
                {[
                  { label: "Purchase", to: "/purchase" },
                  { label: "Refinance", to: "/refinance" },
                  { label: "Cash Out", to: "/refinance-cashout" },
                  { label: "Loan Types", to: "/loan-types" },
                  { label: "Calculators", to: "/calculators" },
                  { label: "Blog", to: "/blog" },
                  { label: "FAQ", to: "/faq" },
                  { label: "About", to: "/about" },
                  { label: "Contact", to: "/contact" },
                  { label: "Realtor Portal", to: "/", hash: "realtor" },
                ].map((l) => (
                  <motion.li
                    key={l.label}
                    variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                  >
                    <Link
                      to={l.to}
                      hash={l.hash}
                      onClick={() => setOpen(false)}
                      className="block py-3 border-b border-border font-display text-lg text-primary"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-6 flex flex-col gap-2">
                <Button variant="accent" asChild><Link to="/contact" onClick={() => setOpen(false)}>Apply Now</Link></Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link
          to={to}
          className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors group"
          activeProps={{ className: "text-primary" }}
        >
          {children}
          <span className="absolute left-4 right-4 -bottom-0.5 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
        </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
}

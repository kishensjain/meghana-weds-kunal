import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

const links = ["Home", "Our Story", "Events", "Gallery", "RSVP"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "nav-scrolled" : "text-white"}`}
    >
      <nav
        className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 md:px-12"
        aria-label="Main navigation"
      >
        <a href="#home" className="font-serif text-xl tracking-[0.18em]">
          M <span className="text-gold">&</span> K
        </a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="nav-link"
            >
              {link}
            </a>
          ))}
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent className="mobile-menu-sheet md:hidden">
            <SheetTitle className="sr-only">Mobile navigation</SheetTitle>
            <SheetDescription className="sr-only">
              Navigate to the wedding sections
            </SheetDescription>
            <div className="mobile-menu">
              {links.map((link) => (
                <SheetTrigger asChild key={link}>
                  <a href={`#${link.toLowerCase().replace(" ", "-")}`}>
                    {link}
                  </a>
                </SheetTrigger>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}

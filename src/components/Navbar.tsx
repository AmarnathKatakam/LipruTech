import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

// Primary navigation links intentionally stay short for quick scanning.
const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Technologies", path: "/technologies" },
  // { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const location = useLocation();

  // Scroll state drives the sticky header treatment.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Theme toggling currently relies on the root `dark` class.
  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-lg" : "bg-transparent"
      }`}
    >
      {/* Desktop Navigation */}
      <nav
        className="container-wide mx-auto flex items-center justify-between h-14 md:h-16 px-4 md:px-8"
        aria-label="Primary navigation"
      >
        <Link to="/" className="flex items-center" aria-label="LiPru Technologies home">
          <img
            src="/logo-mark-Light.png"
            alt="LiPru Technologies"
            className="h-10 w-auto object-contain dark:hidden md:h-11"
            loading="eager"
            decoding="async"
          />
          <img
            src="/logo-mark-Dark.png"
            alt="LiPru Technologies"
            className="hidden h-10 w-auto object-contain dark:block md:h-11"
            loading="eager"
            decoding="async"
          />
          <img
            src="/LiPru-logo-Text-Light.png"
            alt="LiPru Technologies"
            className="h-8 w-auto object-contain dark:hidden md:h-8"
            loading="eager"
            decoding="async"
          />
          <img
            src="/LiPru-logo-Text-Dark.png"
            alt="LiPru Technologies"
            className="hidden h-8 w-auto object-contain dark:block md:h-8"
            loading="eager"
            decoding="async"
          />
          {/* <span className="navbar-brand-text ml-1 text-foreground">Technologies</span> */}
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`group px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all duration-300 relative ${
                location.pathname === link.path
                  ? "text-primary font-semibold"
                  : "text-black dark:text-white hover:text-primary"
              }`}
            >
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                {link.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDark}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link to="/contact" className="hidden md:block">
            <Button variant="hero" size="sm">Get Started</Button>
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
            aria-label={mobileOpen ? "Close mobile navigation" : "Open mobile navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-navigation"
            className="lg:hidden glass-strong border-t border-border/50 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium no-underline transition-all duration-300 ${
                      location.pathname === link.path
                        ? "gradient-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link to="/contact" className="mt-2">
                <Button variant="hero" className="w-full">Get Started</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

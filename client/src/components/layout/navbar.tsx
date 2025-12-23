import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import logo from "@assets/logo_wolvex_1766485286507.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-2" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("hero")}>
           <img src={logo} alt="Wolvex Logo" className="h-10 w-auto" style={{ mixBlendMode: 'lighten' }} />
           <span className="text-xl font-bold font-orbitron tracking-wider text-white">WOLVEX</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Services", "About", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-sm uppercase tracking-widest text-gray-300 hover:text-primary transition-colors font-rajdhani font-semibold"
            >
              {item}
            </button>
          ))}
          <Button 
            className="bg-primary hover:bg-primary/80 text-white rounded-none px-6 font-orbitron text-xs tracking-widest clip-path-slant"
            onClick={() => scrollToSection("contact")}
          >
            GET STARTED
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {["Services", "About", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-sm uppercase tracking-widest text-gray-300 hover:text-primary transition-colors font-rajdhani font-semibold py-2"
                >
                  {item}
                </button>
              ))}
              <Button 
                className="bg-primary hover:bg-primary/80 text-white w-full rounded-none font-orbitron text-xs tracking-widest mt-4"
                onClick={() => scrollToSection("contact")}
              >
                GET STARTED
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

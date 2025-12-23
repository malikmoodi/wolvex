import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@assets/generated_images/futuristic_abstract_red_and_black_cyber_data_flow_background.png";

export function Hero() {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Futuristic Background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="container relative z-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-block border border-primary/30 bg-primary/10 px-4 py-1.5 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-primary font-rajdhani font-bold tracking-[0.2em] text-sm uppercase">Next Gen Solutions</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-orbitron tracking-tighter text-white leading-none">
            FORGING THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-500">FUTURE</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light font-exo leading-relaxed">
            Wolvex Services empowers enterprises with cutting-edge AI integration, Blockchain development, and next-level digital transformation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white rounded-none px-8 py-6 font-orbitron tracking-widest text-sm relative group overflow-hidden"
              onClick={scrollToServices}
            >
              <div className="absolute inset-0 w-full h-full bg-white/20 translate-y-full transition-transform group-hover:translate-y-0 duration-300" />
              <span className="relative">EXPLORE SERVICES</span>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-none px-8 py-6 font-orbitron tracking-widest text-sm backdrop-blur-sm"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              CONTACT US
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToServices}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}

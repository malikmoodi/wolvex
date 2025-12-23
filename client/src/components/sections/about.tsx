import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative">
      <div className="container px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              <span className="text-primary">// </span> ABOUT WOLVEX
            </h2>
            <h3 className="text-xl md:text-2xl font-rajdhani font-semibold text-gray-200">
              Architecting the Digital Frontier
            </h3>
            <p className="text-gray-400 font-exo leading-relaxed">
              Wolvex Services is more than a development agency; we are a collective of visionaries, engineers, and strategists dedicated to pushing the boundaries of what's possible.
            </p>
            <p className="text-gray-400 font-exo leading-relaxed">
              Founded on the principles of innovation and precision, we specialize in bridging the gap between complex emerging technologies and practical business applications. Whether it's integrating generative AI or building robust blockchain infrastructures, we deliver excellence.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="text-4xl font-orbitron font-bold text-primary mb-2">50+</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Projects Delivered</p>
              </div>
              <div>
                <h4 className="text-4xl font-orbitron font-bold text-primary mb-2">24/7</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Support & Maintenance</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square md:aspect-video rounded-lg overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10"></div>
              {/* Abstract decorative graphic */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-32 h-32 border-4 border-primary rounded-full animate-pulse opacity-50"></div>
                 <div className="absolute w-48 h-48 border border-white/20 rounded-full animate-spin-slow"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-black to-transparent">
                 <p className="text-white font-rajdhani font-bold text-lg">"We build what others only imagine."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

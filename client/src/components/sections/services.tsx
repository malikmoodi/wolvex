import { motion } from "framer-motion";
import { Brain, Database, Smartphone, Users, Code, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Brain,
    title: "AI Integration",
    description: "Harness the power of Machine Learning and Large Language Models to automate processes and generate insights."
  },
  {
    icon: Database,
    title: "Blockchain Dev",
    description: "Secure, decentralized solutions for the next web. Smart contracts, dApps, and enterprise blockchain integration."
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications designed with futuristic UI/UX and high performance."
  },
  {
    icon: Users,
    title: "Resource Augmentation",
    description: "Scale your team instantly with our elite pool of developers, designers, and tech strategists."
  },
  {
    icon: Code,
    title: "Custom Software",
    description: "Tailored software solutions built from the ground up to address your specific business challenges."
  },
  {
    icon: Globe,
    title: "Digital Transformation",
    description: "End-to-end digital overhaul for legacy businesses looking to thrive in the modern digital economy."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            <span className="text-primary">// </span> OUR SERVICES
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            Comprehensive technological solutions designed to propel your business into the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card border-none h-full group hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-orbitron tracking-wide text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 font-exo leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

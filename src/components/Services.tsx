import { motion } from "motion/react";
import { Laptop, Palette, Megaphone, Smartphone, Layers, Search } from "lucide-react";

const services = [
  {
    title: "Digital Strategy",
    desc: "Data-driven marketing strategies to scale your brand reach and engagement.",
    icon: Megaphone
  },
  {
    title: "UX/UI Design",
    desc: "Modern, high-end interfaces and seamless user experiences for web and mobile.",
    icon: Smartphone
  },
  {
    title: "Graphic Design",
    desc: "Visual storytelling through premium brand identities and marketing materials.",
    icon: Palette
  },
  {
    title: "Web Development",
    desc: "High-performance websites built with modern frameworks and interactive elements.",
    icon: Laptop
  },
  {
    title: "Brand Mockups",
    desc: "Realistic, futuristic visualizations for product launches and brand concepts.",
    icon: Layers
  },
  {
    title: "Ad Campaigns",
    desc: "Targeted Google and Meta ad campaigns optimized for maximum ROI.",
    icon: Search
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-matte-black p-12 hover:bg-white/5 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <service.icon className="w-12 h-12 text-neon-green" />
              </div>
              <h3 className="text-[12px] uppercase tracking-[0.4em] text-neon-green mb-12 font-black">
                0{index + 1} // {service.title}
              </h3>
              <p className="text-xl md:text-2xl font-black uppercase tracking-tight leading-tight mb-4">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

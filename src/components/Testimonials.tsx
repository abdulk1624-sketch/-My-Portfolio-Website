import { motion } from "motion/react";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    { name: "John Smith", role: "CEO, TechFlow", text: "Abdul transformed our digital presence with a unique aesthetic that perfectly captures our brand identity." },
    { name: "Sarah Jenkins", role: "Marketing Director", text: "The level of detail in the motion graphics and UI design exceeded our expectations. Highly professional." },
  ];

  return (
    <section className="py-24 px-6 bg-white/5 mx-6 rounded-[3rem] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">CLIENT <span className="text-neon-green">WORDS</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-neon-green/20" />
              <p className="text-xl italic text-white/80 mb-8 leading-relaxed">"{r.text}"</p>
              <div>
                <p className="font-bold text-lg">{r.name}</p>
                <p className="text-neon-green text-sm uppercase tracking-widest">{r.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { ExternalLink, Eye } from "lucide-react";

export default function Projects() {
  const projects = [1, 2, 3];

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <h2 className="text-[60px] md:text-[120px] font-black uppercase tracking-tighter leading-none mb-4">
          SELECTED <br />
          <span className="text-transparent text-stroke">WORKS</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`group relative overflow-hidden bg-white/5 border border-white/10 ${
              i === 0 ? "md:col-span-8 h-[500px]" : "md:col-span-4 h-[500px]"
            }`}
          >
            <img 
              src={`https://picsum.photos/seed/project${p}/1200/800`} 
              alt="Project" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 p-12 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neon-green">
                  PROJECT 0{p}
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 truncate max-w-xs">
                  Strategy / Design / Development
                </span>
              </div>
              
              <div>
                <h3 className="text-[40px] font-black uppercase tracking-tighter leading-none mb-6">
                  CONCEPT <br /> PHANTOM {p}
                </h3>
                <div className="flex gap-4">
                  <button className="bg-neon-green text-black px-6 py-3 text-[10px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                    Case Study
                  </button>
                  <button className="border border-white/20 px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:border-white transition-all">
                    Live Demo
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

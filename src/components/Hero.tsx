import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 pt-24 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end"
      >
        <div className="md:col-span-8 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[14px] font-bold uppercase tracking-[0.4em] text-neon-green glow-text mb-4"
          >
            Digital Architect & Strategy Expert
          </motion.div>
          
          <h1 className="text-[70px] sm:text-[90px] md:text-[120px] font-black uppercase tracking-tighter leading-[0.85] mb-8">
            ABDUL <br />
            <span className="text-transparent text-stroke">AHAD</span> <br />
            KHAN
          </h1>

          <div className="flex flex-col sm:flex-row gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-neon-green text-matte-black font-black uppercase text-sm shadow-[0_0_20px_rgba(57,255,20,0.4)]"
            >
              Hire Me
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 border border-white/20 hover:border-neon-green font-black uppercase text-sm backdrop-blur-sm transition-all"
            >
              View Projects
            </motion.button>
          </div>
        </div>

        <div className="md:col-span-4">
          <p className="text-white/50 text-sm md:text-base leading-relaxed border-l-2 border-neon-green pl-6 py-2 italic font-medium">
            Passionate digital marketing student focused on creating innovative and user-centric digital experiences with expertise in UX/UI design, brand mockups, and digital strategy. Blending creativity with functionality.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

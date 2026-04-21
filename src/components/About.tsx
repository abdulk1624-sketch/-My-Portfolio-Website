import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden neon-border">
            <img 
              src="https://picsum.photos/seed/creative/800/1000" 
              alt="Abdul Ahad Khan" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative box */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-neon-green -z-10 rounded-2xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            ABOUT <span className="text-neon-green">ME</span>
          </h2>
          <p className="text-xl text-white/80 leading-relaxed mb-6">
            Passionate digital marketing student focused on creating innovative and user-centric digital experiences with expertise in UX/UI design, brand mockups, motion graphics, and digital strategy.
          </p>
          <p className="text-lg text-white/60 leading-relaxed mb-8">
            I blend creativity with functionality to help brands connect meaningfully with their audience. My journey is fueled by a desire to push boundaries in the luxury-tech aesthetic while delivering high-performance digital results.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-neon-green font-display text-4xl font-bold">4+</p>
              <p className="text-sm uppercase tracking-tighter text-white/40">Years Learning</p>
            </div>
            <div>
              <p className="text-neon-green font-display text-4xl font-bold">50+</p>
              <p className="text-sm uppercase tracking-tighter text-white/40">Projects Visualized</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

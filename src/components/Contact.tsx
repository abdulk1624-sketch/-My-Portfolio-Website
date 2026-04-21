import { motion } from "motion/react";
import { Mail, Linkedin, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-white/5 border border-white/10 p-12 md:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px] -mr-48 -mt-48" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
          <div>
            <h2 className="text-[50px] md:text-[80px] font-black uppercase leading-none tracking-tighter mb-8">
              GET IN <br />
              <span className="text-neon-green">TOUCH</span>
            </h2>
            <p className="text-xl text-white/50 mb-12 max-w-md font-medium italic">
              Ready to architect your next digital venture? High-performance strategy is just a message away.
            </p>
            
            <div className="space-y-4">
              <div className="group border-b border-white/10 pb-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2">Electronic Mail</p>
                <a href="mailto:abdul.k.1624@inspiria.edu.in" className="text-xl md:text-2xl font-black uppercase tracking-tight hover:text-neon-green transition-colors">
                  abdul.k.1624@inspiria.edu.in
                </a>
              </div>
              <div className="group border-b border-white/10 pb-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2">Digital Presence</p>
                <div className="flex gap-8">
                  <a href="#" className="text-xl font-black uppercase tracking-tight hover:text-neon-green transition-colors">LinkedIn</a>
                  <a href="#" className="text-xl font-black uppercase tracking-tight hover:text-neon-green transition-colors">Instagram</a>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-4 flex flex-col justify-end">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="YOUR NAME"
                className="w-full bg-white/5 border border-white/10 px-6 py-5 focus:outline-none focus:border-neon-green/50 transition-all font-black uppercase text-xs tracking-widest"
              />
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS"
                className="w-full bg-white/5 border border-white/10 px-6 py-5 focus:outline-none focus:border-neon-green/50 transition-all font-black uppercase text-xs tracking-widest"
              />
            </div>
            <textarea 
              rows={4}
              placeholder="YOUR MESSAGE"
              className="w-full bg-white/5 border border-white/10 px-6 py-5 focus:outline-none focus:border-neon-green/50 transition-all resize-none font-black uppercase text-xs tracking-widest"
            />
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#39FF14", color: "#000" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-6 bg-transparent border-2 border-neon-green text-neon-green font-black uppercase tracking-[0.2em] text-sm transition-all"
            >
              Initialize Contact
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { Award, GraduationCap, Briefcase } from "lucide-react";

export default function Experience() {
  const education = [
    {
      institution: "Inspiria Knowledge Campus",
      period: "2024 – 2028",
      degree: "Bachelor in Digital Marketing",
      location: "Siliguri, West Bengal, India"
    }
  ];

  const certifications = [
    "Google Ads Search Certification",
    "Facebook Marketing Expert",
    "AI Strategy Certification",
    "Canva Essentials Pro"
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Education - The Solid Green Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-12"
        >
          <div className="bg-neon-green p-12 text-black flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div>
              <h3 className="text-[12px] uppercase tracking-[0.4em] mb-8 font-black border-b border-black/20 pb-2 inline-block">
                Academic Foundation
              </h3>
              <h4 className="text-[40px] md:text-[60px] font-black uppercase leading-tight tracking-tighter mb-4">
                {education[0].institution}
              </h4>
              <p className="text-xl font-bold uppercase tracking-tight">{education[0].degree}</p>
            </div>
            <div className="text-[14px] font-black uppercase tracking-widest text-black/60">
              {education[0].period} // {education[0].location}
            </div>
          </div>
        </motion.div>

        {/* Certifications - Modern Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-12 mt-12"
        >
          <h3 className="text-[12px] uppercase tracking-[0.4em] text-neon-green glow-text mb-8 font-bold">
            Honours & Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-white/5 p-8 border border-white/10 hover:border-neon-green/30 transition-all flex flex-col justify-between h-48"
              >
                <div className="w-8 h-8 rounded-full border border-neon-green/30 flex items-center justify-center text-[10px] font-black text-neon-green">
                  {index + 1}
                </div>
                <span className="text-lg font-black uppercase tracking-tight leading-tight">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

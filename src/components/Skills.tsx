import { motion } from "motion/react";

const skills = [
  { name: "Digital Marketing", level: 90 },
  { name: "Graphic Design", level: 85 },
  { name: "Motion Graphics", level: 80 },
  { name: "UX/UI Design", level: 95 },
  { name: "Web Development", level: 75 },
  { name: "Brand Mockups", level: 88 },
  { name: "Social Media Ads", level: 92 },
  { name: "Google Ads", level: 85 },
  { name: "Canva Pro", level: 98 },
  { name: "AI Tools", level: 90 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="md:col-span-2 lg:col-span-2">
            <h2 className="text-[50px] md:text-[80px] font-black uppercase tracking-tighter leading-none mb-12">
              TECHNICAL <br />
              <span className="text-neon-green">ARSENAL</span>
            </h2>
          </div>
          
          <div className="bg-white/5 p-8 border border-white/10 backdrop-blur-md md:col-span-2 lg:col-span-1 flex flex-col justify-center">
            <p className="text-white/40 text-sm italic border-l-2 border-neon-green pl-4">
              "Mastering the tools that shape the future of digital interaction and market influence."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {skills.map((skill, index) => (
            <div key={skill.name} className="bg-white/5 p-6 border border-white/10 group hover:border-neon-green/50 transition-all">
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-white/50 group-hover:text-neon-green transition-colors">
                  {skill.name}
                </h3>
                <span className="text-neon-green text-[10px] font-black">{skill.level}%</span>
              </div>
              <div className="h-[2px] bg-white/10 w-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.05 }}
                  className="h-full bg-neon-green shadow-[0_0_10px_#39FF14]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

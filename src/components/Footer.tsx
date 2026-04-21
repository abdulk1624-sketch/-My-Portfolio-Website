import { motion } from "motion/react";
import { Github, Linkedin, Mail, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-8 py-12 px-6 max-w-7xl mx-auto border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 z-10 text-center md:text-left">
      <div className="mb-4 md:mb-0">© 2026 ABDUL AHAD KHAN. ALL RIGHTS RESERVED.</div>
      <div className="flex gap-8 flex-wrap justify-center">
        <span>Strategy</span>
        <span>Design</span>
        <span>Development</span>
        <span className="text-neon-green glow-text">AVAILABLE FOR WORK</span>
      </div>
    </footer>
  );
}

import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="mt-8 py-4 group">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-[9px] uppercase tracking-[3px] text-zinc-800 group-hover:text-zinc-400 transition-colors font-mono">
          © {new Date().getFullYear()} Eduardo Ramos — Software Developer
        </p>
      </motion.div>
    </footer>
  );
}

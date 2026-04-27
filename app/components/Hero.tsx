'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 px-4">
      <motion.div className="text-center text-white" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Amna Noor</h1>
        <p className="text-xl text-purple-100 mb-4">Frontend Developer</p>
        <p className="text-purple-200 max-w-xl mx-auto mb-10">Crafting beautiful and scalable web experiences.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="#contact" className="bg-white text-purple-600 font-semibold py-3 px-8 rounded-full">Hire Me</a>
          <a href="#skills" className="border-2 border-white text-white font-semibold py-3 px-8 rounded-full">My Skills</a>
        </div>
      </motion.div>
    </section>
  );
}
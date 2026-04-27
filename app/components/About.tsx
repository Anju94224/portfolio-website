'use client';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-950">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.35em] text-purple-600">About Me</p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Who Am I?
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              Hi! I'm <span className="text-purple-600 font-semibold">Amna Noor</span>, a passionate
              Frontend Developer based in Faisalabad, Pakistan.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I completed my <span className="font-semibold">Bachelor's degree in 2025 from GC University Faisalabad</span> and
              I'm currently pursuing my <span className="font-semibold">Master's in Computer Science</span>.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I also worked as an <span className="font-semibold text-purple-600">Intern at Gamica Cloud</span>, a
              software house in Faisalabad, for almost 6 months where I gained
              real-world experience in web development.
            </p>
          </div>
          {/* Right Side - Info Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Degree", value: "BS Computer Science" },
              { label: "University", value: "GC University Faisalabad" },
              { label: "Experience", value: "6 Months Internship" },
              { label: "Company", value: "Gamica Cloud" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-purple-50 dark:bg-gray-800 rounded-2xl p-4 text-center shadow-sm"
              >
                <p className="text-xs text-purple-600 uppercase tracking-wider mb-1">{item.label}</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
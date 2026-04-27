'use client';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#home" className="text-xl font-bold text-purple-600">
          Amna Noor
        </a>
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
          <a href="#home" className="hover:text-purple-600 transition">Home</a>
          <a href="#about" className="hover:text-purple-600 transition">About</a>
          <a href="#skills" className="hover:text-purple-600 transition">Skills</a>
          <a href="#contact" className="hover:text-purple-600 transition">Contact</a>
        </div>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600 dark:text-gray-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-4 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-950">
          <a href="#home" onClick={() => setIsOpen(false)} className="hover:text-purple-600 transition">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-purple-600 transition">About</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="hover:text-purple-600 transition">Skills</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-purple-600 transition">Contact</a>
        </div>
      )}
    </nav>
  );
}
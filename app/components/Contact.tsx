'use client';
import { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('amnanoor9003@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900">Get In Touch</h2>
        <p className="mt-4 text-gray-600">Feel free to reach out!</p>
        <p className="mt-4 text-purple-600 font-semibold text-lg">amnanoor9003@gmail.com</p>
         <button onClick={copyEmail} className="mt-6 bg-purple-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-purple-700 transition-all duration-300">
          {copied ? '✅ Email Copied!' : '📧 Copy Email'}
        </button>
        <div className="mt-4">  
            <a href="https://github.com/Anju94224" target="_blank" rel="noopener noreferrer" className="text-purple-600 underline">GitHub Profile</a>
        </div>
        </div>
    </section>
  );
}
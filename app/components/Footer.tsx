export default function Footer() {
  return (
    <footer className="py-6 px-4 bg-slate-50 dark:bg-gray-900 border-t border-slate-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>© 2025 Amna Noor. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#home" className="hover:text-purple-600 transition">Home</a>
          <a href="#about" className="hover:text-purple-600 transition">About</a>
          <a href="#skills" className="hover:text-purple-600 transition">Skills</a>
          <a href="#contact" className="hover:text-purple-600 transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}
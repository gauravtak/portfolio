const Footer = () => (
  <footer className="border-t border-white/10 bg-ink/70 text-sm text-white/50">
    <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 sm:flex-row sm:justify-between">
      <p>© {new Date().getFullYear()} Gaurav Tak</p>
      <p>Built with React, Three.js + Tailwind</p>
    </div>
  </footer>
);

export default Footer;

const Eyebrow = ({ children }: { children: string }) => (
  <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-cyan-200/70">
    <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-violet-400 to-cyan-300" />
    {children}
  </p>
);

export default Eyebrow;

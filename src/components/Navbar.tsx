import { Link, NavLink } from "react-router";
import MotionToggle from "../motion/MotionToggle";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `border px-2.5 py-2 text-sm transition sm:px-4 ${
    isActive
      ? "border-violet-400/50 bg-violet-400/10 text-white"
      : "border-transparent text-white/70 hover:border-white/10 hover:text-white"
  }`;

const Navbar = () => (
  <header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-ink/75 backdrop-blur-md">
    <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-4 sm:px-5">
      <Link to="/" aria-label="Gaurav Tak, home" className="mr-auto flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center border border-violet-400/40 bg-white/5 font-display font-bold">
          GT
        </span>
        <span className="hidden leading-tight md:block">
          <span className="block text-sm font-bold text-white/90">Gaurav Tak</span>
          <span className="block text-xs text-white/55">Full-Stack Software Engineer</span>
        </span>
      </Link>
      <nav aria-label="Main" className="flex gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end className={linkClass}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <MotionToggle />
    </div>
  </header>
);

export default Navbar;

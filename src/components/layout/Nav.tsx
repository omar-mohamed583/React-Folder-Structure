import { useRef } from "react";

export default function Nav() {
  const nav = useRef<HTMLDivElement | null>(null);
  return (
    <nav className="md:flex transition-all content-center md:last:flex">
      <button
        className="grid gap-1 md:hidden min-w-11 rounded-lg border border-white-300/50 p-2"
        onClick={() => nav?.current?.classList.toggle("active")}
      >
        <span className="w-full h-1 rounded-xl bg-amber-400"></span>
        <span className="w-full h-1 rounded-xl bg-amber-400"></span>
        <span className="w-full h-1 rounded-xl bg-amber-400"></span>
      </button>

      <div
        ref={nav}
        className="top-[101%] flex right-0 opacity-0 pointer-events-none z-10 absolute md:static flex-col md:flex-row [&.active]:pointer-events-auto md:bg-transparent [&.active]:opacity-100 gap-5 p-4 transition-opacity duration-200 bg-zinc-400 rounded-b-lg md:opacity-100 md:pointer-events-auto"
      >
        <a
          href="#hero"
          className="fancy-link"
        >
          Home
        </a>
        <a
          href="#about"
          className="fancy-link"
        >
          About
        </a>
        <a
          href="#stat"
          className="fancy-link"
        >
          Statistics
        </a>
        <a
          href="#test"
          className="fancy-link"
        >
          Testimonials
        </a>
      </div>
    </nav>
  );
}

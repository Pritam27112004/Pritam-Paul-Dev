
import { Link } from "react-router-dom";

const sections = [
  { name: "About", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Education", path: "/education" },
  { name: "Experience", path: "/experience" },
  { name: "Projects", path: "/projects" },
  { name: "Publications", path: "/publications" },
  { name: "Certifications", path: "/certifications" },
  { name: "Courses", path: "/courses" },
  { name: "Achievements", path: "/achievements" },
  { name: "Participation", path: "/participation" },
  { name: "Talks", path: "/talks" },
  { name: "Leadership", path: "/leadership" },
  { name: "Services", path: "/services" },
];

function Navbar() {
  return (
    <header className="w-full bg-[#181818] border-b border-[#3a3a3a]">

      {/* Main Navbar */}
      <div className="w-full px-8 max-md:px-4 min-h-[80px] max-md:py-3 flex flex-wrap items-center justify-between gap-8">

        <Link
          to="/"
          className="text-[#f5f5f5] hover:text-white text-[38px] max-md:text-[29px] leading-none font-normal transition-colors"
        >
          Pritam Paul
        </Link>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 max-md:gap-x-3.5">

          <Link to="/" className="text-[#ff4b4b] hover:text-[#ff6666] text-[28px] max-md:text-[20px] transition-colors">
            Home
          </Link>

          <Link to="/blog" className="text-[#ff4b4b] hover:text-[#ff6666] text-[28px] max-md:text-[20px] transition-colors">
            Blog
          </Link>

          {/* Animated Resume */}
          <a
            href="https://drive.google.com/file/d/1KOL1IsYzR82NZWerf8ArWq0vxZNV0CJx/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-highlight"
          >
            <svg
              className="resume-highlight-svg"
              viewBox="0 0 180 55"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="resume-highlight-path"
                d="M27 5 C10 5 5 13 5 27 C5 43 13 49 29 49 L151 48 C169 47 175 40 174 25 C173 10 164 5 148 5 C108 3 66 8 27 5 Z"
              />
            </svg>

            <span>Resume</span>
          </a>

          <a
            href="https://drive.google.com/file/d/17Ankc_t_dYd2amoUp0N4A-YkXR6Owr2g/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#ff4b4b] hover:text-[#ff6666] text-[28px] max-md:text-[20px] transition-colors"
          >
            CV
          </a>

          <a
            href="https://drive.google.com/file/d/1trZFq7J_zy7zMf4Ap1ZqSOOts2elXt7M/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#ff4b4b] hover:text-[#ff6666] text-[28px] max-md:text-[20px] transition-colors"
          >
            Research-CV
          </a>

          {/* My Zone Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-[#ff4b4b] hover:text-[#ff6666] text-[28px] max-md:text-[20px] transition-colors">
              My Zone
              <span className="text-[12px]">▼</span>
            </button>

            <div className="absolute right-0 top-full pt-2 hidden group-hover:block group-focus-within:block min-w-[140px] z-50">
              <div className="bg-[#222222] border border-[#3a3a3a] rounded-md shadow-lg overflow-hidden">
                <Link to="/books" className="block px-4 py-2.5 text-[#ff4b4b] hover:bg-[#333333] hover:text-[#ff6666] text-[16px] transition-colors">
                  Books
                </Link>

                <Link to="/hobbies" className="block px-4 py-2.5 text-[#ff4b4b] hover:bg-[#333333] hover:text-[#ff6666] text-[16px] transition-colors">
                  Hobbies
                </Link>
              </div>
            </div>
          </div>

        </nav>
      </div>

      {/* Secondary Portfolio Navbar */}
      <div className="w-full border-t border-[#303030]">
        <nav
          aria-label="Portfolio sections"
          className="w-full px-8 max-md:px-4 py-6"
        >
          <div className="w-full flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            {sections.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-[#b5b5b5] hover:text-[#ff4b4b] text-[18px] max-md:text-[16px] font-normal whitespace-nowrap transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Resume Animation */}
      <style>{`
        .resume-highlight {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 7px 20px;
          isolation: isolate;
          color: #ffc83d;
          font-size: 28px;
          line-height: 1.4;
          font-weight: 800;
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .resume-highlight:hover {
          color: #ffe28a;
        }

        .resume-highlight span {
          position: relative;
          z-index: 1;
        }

        .resume-highlight-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
          z-index: 0;
        }

        .resume-highlight-path {
          fill: none;
          stroke: #ffc83d;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 500;
          stroke-dashoffset: 500;
          animation:
            resumeDraw 1.5s ease forwards,
            resumeGlow 2.5s ease-in-out 1.5s infinite alternate;
        }

        @keyframes resumeDraw {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes resumeGlow {
          from {
            filter: drop-shadow(0 0 1px #ffc83d);
          }
          to {
            filter: drop-shadow(0 0 6px #ffc83d);
          }
        }

        @media (max-width: 768px) {
          .resume-highlight {
            font-size: 20px;
            padding: 5px 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .resume-highlight-path {
            animation: none;
            stroke-dashoffset: 0;
          }
        }
      `}</style>

    </header>
  );
}

export default Navbar;


import {
  FaGithub,
  FaFileAlt,
  FaLinkedin,
  FaTwitter,
  FaResearchgate,
  FaGoogle,
} from "react-icons/fa";

import {
  SiLeetcode,
  SiGeeksforgeeks,
} from "react-icons/si";

import { MdEmail, MdCode } from "react-icons/md";
import { MapPin, ArrowUpRight } from "lucide-react";

function Hero() {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Pritam27112004",
      icon: <FaGithub />,
    },
    {
      name: "Resume",
      url: "https://drive.google.com/file/d/1KOL1IsYzR82NZWerf8ArWq0vxZNV0CJx/view?usp=drive_link",
      icon: <FaFileAlt />,
    },
    {
      name: "CV",
      url: "https://drive.google.com/file/d/17Ankc_t_dYd2amoUp0N4A-YkXR6Owr2g/view?usp=drive_link",
      icon: <FaFileAlt />,
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/Pr27-2004Paul/",
      icon: <SiLeetcode />,
    },
    {
      name: "GeeksForGeeks",
      url: "https://www.geeksforgeeks.org/profile/paulpriynf6",
      icon: <SiGeeksforgeeks />,
    },
    {
      name: "Coding",
      url: "https://codolio.com/profile/pritampp",
      icon: <MdCode />,
    },
    {
      name: "ResearchGate",
      url: "https://www.researchgate.net/profile/Pritam-Paul-12",
      icon: <FaResearchgate />,
    },
    {
      name: "Google Scholar",
      url: "https://scholar.google.com/citations?user=dH8uodsAAAAJ&hl=en",
      icon: <FaGoogle />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/pritam-paul-530660306/",
      icon: <FaLinkedin />,
    },
    {
      name: "Twitter / X",
      url: "https://x.com/pritam_pau73310",
      icon: <FaTwitter />,
    },
  ];

  return (
    <section
      id="about"
      className="w-full py-12 max-md:py-8 border-b border-[#303030]"
    >
      <style>{`
        @keyframes yellow-line-move {
          0% {
            transform: scaleX(0);
            transform-origin: left;
          }
          45% {
            transform: scaleX(1);
            transform-origin: left;
          }
          55% {
            transform-origin: right;
          }
          100% {
            transform: scaleX(0);
            transform-origin: right;
          }
        }

        @keyframes yellow-glow {
          0%, 100% {
            filter: drop-shadow(0 0 2px #F2A900);
            opacity: 0.7;
          }
          50% {
            filter: drop-shadow(0 0 8px #F2A900);
            opacity: 1;
          }
        }

        @keyframes resume-draw {
          from {
            stroke-dashoffset: 260;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes image-accent {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes sunset-underline {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes highlight-sweep {
          0% {
            background-position: 100% 0;
          }
          100% {
            background-position: -100% 0;
          }
        }

        .hero-yellow-line {
          animation: yellow-line-move 3s ease-in-out infinite;
        }

        .hero-yellow-glow {
          animation: yellow-glow 2.5s ease-in-out infinite;
        }

        .resume-highlight-path {
          stroke-dasharray: 260;
          stroke-dashoffset: 260;
          animation: resume-draw 1.8s ease-out 0.5s forwards;
        }

        .hero-image-accent {
          animation: image-accent 4s ease-in-out infinite;
        }

        .sunset-underline {
          animation: sunset-underline 3s ease-in-out infinite;
        }

        .hero-highlight-text {
          background: linear-gradient(
            110deg,
            transparent 0%,
            transparent 35%,
            rgba(242, 169, 0, 0.22) 50%,
            transparent 65%,
            transparent 100%
          );
          background-size: 250% 100%;
          animation: highlight-sweep 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-yellow-line,
          .hero-yellow-glow,
          .resume-highlight-path,
          .hero-image-accent,
          .sunset-underline,
          .hero-highlight-text {
            animation: none !important;
          }

          .resume-highlight-path {
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      {/* MAIN HERO */}
      <div className="grid grid-cols-[1fr_280px] max-lg:grid-cols-[1fr_240px] max-md:grid-cols-1 gap-12 max-md:gap-8 items-center">

        {/* LEFT CONTENT */}
        <div className="min-w-0">

          {/* INTRO LABEL */}
          <div className="flex items-center gap-2 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#ff4b4b] animate-pulse" />

            <p className="text-[#ff4b4b] text-[14px] font-semibold tracking-[2px] uppercase">
              About Me
            </p>
          </div>

          {/* NAME + MOVING UNDERLINE */}
          <div className="inline-block relative mb-5">
            <h1 className="text-[48px] max-lg:text-[40px] max-md:text-[36px] font-bold leading-[1.2] tracking-tight text-[#f5f5f5]">
              Hello, I'm{" "}
              <span className="text-[#ff4b4b]">
                Pritam Paul.
              </span>
            </h1>

            <div className="relative h-[4px] mt-3 w-full max-w-[310px] rounded-full bg-[#303030] overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-full rounded-full bg-[#F2A900] hero-yellow-line hero-yellow-glow" />
            </div>
          </div>

          {/* PROFESSIONAL IDENTITY */}
          <h2 className="text-[22px] max-md:text-[18px] font-medium text-[#d5d5d5] leading-[1.6] mb-5">
            Computer Science Undergraduate
            <span className="text-[#F2A900]"> · </span>
            Software Development
            <span className="text-[#F2A900]"> · </span>
            Machine Learning & Data Science
          </h2>

          {/* LOCATION */}
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#383838] bg-[#202020] mb-6 hover:border-[#F2A900]/50 transition-colors">
            <MapPin size={16} className="text-[#F2A900]" />
            <span className="text-[#bdbdbd] text-[14px]">
              Kolkata, India
            </span>
          </div>

          {/* BIO */}
          <div className="text-[#bdbdbd] text-[17px] max-md:text-[15px] leading-[1.9] mb-5">
            <p>
              Hello World! I'm a Computer Science undergraduate passionate
              about{" "}
              <span className="text-[#f5f5f5] hero-highlight-text">
                problem-solving, engineering, and building technology.
              </span>{" "}
              My interests span Software Engineering, Data Engineering,
              Machine Learning, and Deep Learning.
            </p>

            <p className="mt-4">
              I've previously worked as a Summer Research Intern at
              IEM-IEDC Lab and as a Quality Assurance Engineer at
              empwr.edNEXT. I have also contributed to open-source
              development through GirlScript Summer of Code 2026.
            </p>

            <p className="mt-4">
              Beyond development and research, I enjoy teaching,
              collaborating with communities, and continuously learning
              new technologies.
            </p>
          </div>

          {/* INTEREST TAGS */}
          <div className="flex flex-wrap gap-2 mb-7">
            {[
              "Problem Solving",
              "Software Engineering",
              "Machine Learning",
              "Data Engineering",
              "Research",
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-[13px] text-[#ff7777] bg-[#ff4b4b]/10 border border-[#ff4b4b]/20 hover:border-[#F2A900]/70 hover:text-[#F2A900] transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CONTACT BUTTON */}
          <a
            href="mailto:paulpritam417@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#ff4b4b] bg-transparent !text-[#ff4b4b] text-[15px] font-semibold hover:!bg-[#ff4b4b] hover:!text-white transition-all duration-300"
          >
            <MdEmail size={19} />
            Get in Touch
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* RIGHT SIDE: PROFILE + GIF */}
        <div className="flex flex-col items-center max-md:order-first">

          {/* PROFILE IMAGE */}
          <div className="relative w-[250px] h-[330px] max-lg:w-[220px] max-lg:h-[290px] max-md:w-[190px] max-md:h-[250px]">

            {/* RED FRAME */}
            <div className="absolute -top-3 -right-3 w-full h-full border-2 border-[#ff4b4b] rounded-2xl" />

            {/* PROFILE PHOTO */}
            <div className="relative w-full h-full overflow-hidden rounded-2xl border border-[#444] bg-[#202020]">
              <img
                src="/image2.jpeg"
                alt="Pritam Paul"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* MOVING YELLOW CORNER */}
            <div className="absolute -bottom-3 -left-3 w-16 h-16 border-l-4 border-b-4 border-[#F2A900] rounded-bl-xl hero-image-accent" />
          </div>

          {/* SUNSET MEDITATION GIF */}
          <div className="mt-7 w-[280px] max-lg:w-[240px] max-md:w-[230px]">

            <div className="overflow-hidden rounded-xl border border-[#303030] bg-[#1d1d1d] shadow-lg">
              <img
                src="/pp.gif"
                alt="Animated sunset meditation illustration"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* MOVING YELLOW UNDERLINE BELOW GIF */}
            
          </div>

          {/* NAME */}
         
        </div>
      </div>

      {/* SOCIAL LINKS */}
      <div className="mt-12 pt-7 border-t border-[#303030]">

        <div className="flex items-center justify-between gap-3 mb-5 max-sm:flex-col max-sm:items-start">
          <h3 className="text-[#f5f5f5] text-[19px] font-semibold">
            Find Me Around the Web
          </h3>

          <span className="text-[#888888] text-[13px]">
            Connect · Explore · Collaborate
          </span>
        </div>

        <div className="grid grid-cols-5 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 px-4 py-3 rounded-lg border border-[#303030] bg-[#1d1d1d] !text-[#bdbdbd] hover:!text-[#F2A900] hover:border-[#F2A900]/60 hover:bg-[#242020] transition-all duration-300"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="text-[18px] shrink-0 group-hover:scale-110 transition-transform">
                  {link.icon}
                </span>

                <span className="relative inline-block text-[13px] font-medium truncate">
                  {link.name}

                  {/* ANIMATED RESUME HIGHLIGHT */}
                  {link.name === "Resume" && (
                    <svg
                      className="absolute -inset-x-2 -inset-y-2 w-[calc(100%+16px)] h-[calc(100%+16px)] overflow-visible pointer-events-none"
                      viewBox="0 0 100 40"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M8 23 C5 12 13 5 30 5 C51 2 82 5 91 13 C99 23 87 34 68 35 C45 38 15 35 8 23Z"
                        stroke="#F2A900"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="resume-highlight-path"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}

                  {/* MOVING YELLOW HOVER UNDERLINE */}
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#F2A900] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded-full" />
                </span>
              </span>

              <ArrowUpRight
                size={14}
                className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;

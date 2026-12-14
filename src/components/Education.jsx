

function Education() {
  return (
    <section
      id="education"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Education
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      <div className="space-y-9">

        {/* ================================= */}
        {/* B.TECH - IEM KOLKATA */}
        {/* ================================= */}

        <article className="group flex items-center gap-7 max-md:gap-4 max-md:items-start">

          {/* Institute Image */}
          <div className="w-[190px] h-[170px] max-md:w-[110px] max-md:h-[120px] flex-shrink-0 overflow-hidden rounded-xl border border-[#383838] bg-[#222222]">
            <img
              src="/iem.jpeg"
              alt="Institute of Engineering and Management, Kolkata"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Education Details */}
          <div className="flex-1 min-w-0">

            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
                Undergraduate
              </span>

              <span className="text-[#888888] text-[13px]">
                2024 – 2028
              </span>
            </div>

            <h3 className="text-[#f5f5f5] text-[22px] max-md:text-[17px] leading-[1.4] font-semibold mb-2 group-hover:text-[#ff4b4b] transition-colors">
              Bachelor of Technology in Computer Science and Engineering
            </h3>

            <p className="text-[#ff4b4b] text-[18px] max-md:text-[15px] font-medium mb-3">
              Institute of Engineering & Management (IEM), Kolkata
            </p>

            <div className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
              <p>
                University of Engineering and Management (UEM), Kolkata, India
              </p>

              <p>
                <span className="text-[#eeeeee]">Major:</span>{" "}
                Computer Science & Engineering
              </p>

              <p>
                <span className="text-[#eeeeee]">Minor:</span>{" "}
                Cyber Security
              </p>

              <p>
                <span className="text-[#eeeeee]">CGPA:</span>{" "}
                <span className="text-[#ffc83d] font-semibold">
                  9.48/10
                </span>
              </p>
            </div>

          </div>
        </article>

        {/* Divider */}
        <div className="border-t border-[#303030]" />

        {/* ================================= */}
        {/* AIT BANGKOK */}
        {/* ================================= */}

        <article className="group flex items-center gap-7 max-md:gap-4 max-md:items-start">

          {/* Institute Image */}
          <div className="w-[190px] h-[170px] max-md:w-[110px] max-md:h-[120px] flex-shrink-0 overflow-hidden rounded-xl border border-[#383838] bg-[#222222]">
            <img
  src="/ait.png"
  alt="Asian Institute of Technology, Bangkok"
  className="w-full h-full object-contain rounded-xl"
/>
          </div>

          {/* Education Details */}
          <div className="flex-1 min-w-0">

            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
                International Certification
              </span>

              <span className="text-[#888888] text-[13px]">
                June 2026 – July 2026
              </span>
            </div>

            <h3 className="text-[#f5f5f5] text-[22px] max-md:text-[17px] leading-[1.4] font-semibold mb-2 group-hover:text-[#ff4b4b] transition-colors">
              Certificate in Cybersecurity and AI Data Analytics
            </h3>

            <p className="text-[#ff4b4b] text-[18px] max-md:text-[15px] font-medium mb-3">
              Asian Institute of Technology (AIT)
            </p>

            <div className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
              <p>
                Bangkok, Thailand
              </p>

              <p>
                International academic certification in Cybersecurity and AI Data Analytics.
              </p>
            </div>

          </div>
        </article>

        {/* Divider */}
        <div className="border-t border-[#303030]" />

        {/* ================================= */}
        {/* HIGHER SECONDARY - GRADE 12 */}
        {/* ================================= */}

        <article className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-colors duration-300">

          <div className="flex items-center gap-3 mb-3">
            <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
              Higher Secondary
            </span>
          </div>

          <h3 className="text-[#f5f5f5] text-[20px] max-md:text-[18px] font-semibold mb-3 group-hover:text-[#ff4b4b] transition-colors">
            High School – Grade 12
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px]">
              Physics · Chemistry · Mathematics · English
            </p>

            <p className="text-[#ffc83d] text-[17px] font-semibold">
              89.20%
            </p>
          </div>

        </article>

        {/* ================================= */}
        {/* SECONDARY - GRADE 10 */}
        {/* ================================= */}

        <article className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-colors duration-300">

          <div className="flex items-center gap-3 mb-3">
            <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
              Secondary Education
            </span>
          </div>

          <h3 className="text-[#f5f5f5] text-[20px] max-md:text-[18px] font-semibold mb-3 group-hover:text-[#ff4b4b] transition-colors">
            Matriculation – Grade 10
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px]">
              Mathematics · Science · English
            </p>

            <p className="text-[#ffc83d] text-[17px] font-semibold">
              93.30%
            </p>
          </div>

        </article>

      </div>
    </section>
  );
}

export default Education;
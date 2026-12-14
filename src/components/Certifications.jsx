
import { certifications } from "../data/certification.js";

function Certifications() {
  return (
    <section
      id="certifications"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Certifications
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-5">
        {certifications.map((item, index) => (
          <article
            key={index}
            className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            {/* Certification Number */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#ff4b4b]/10 border border-[#ff4b4b]/20 flex items-center justify-center">
                <span className="text-[#ff4b4b] text-[13px] font-semibold">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <span className="text-[#888888] text-[12px] uppercase tracking-wider font-medium">
                Certification
              </span>
            </div>

            {/* Certification Details */}
            <h3 className="text-[#f5f5f5] text-[19px] max-md:text-[17px] leading-[1.5] font-semibold mb-3 group-hover:text-[#ff4b4b] transition-colors">
              {item.title}
            </h3>

            <div className="pt-3 border-t border-[#303030]">
              <p className="text-[#b5b5b5] text-[15px] max-md:text-[14px] leading-[1.6]">
                {item.issuer}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
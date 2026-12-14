
import { experiences } from "../data/experiences";

function Experience() {
  return (
    <section
      id="experience"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Experience
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      <div className="space-y-9">
        {experiences.map((item, index) => (
          <div key={index}>
            <article className="group flex items-center gap-7 max-md:gap-4 max-md:items-start">

              {/* Organization Image */}
              <div className="w-[190px] h-[170px] max-md:w-[110px] max-md:h-[120px] flex-shrink-0 overflow-hidden rounded-xl border border-[#383838] bg-[#222222]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.organization}
                    className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#888888] text-sm text-center p-3">
                    {item.organization}
                  </div>
                )}
              </div>

              {/* Experience Details */}
              <div className="flex-1 min-w-0">

                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
                    Experience
                  </span>

                  <span className="text-[#888888] text-[13px]">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-[#f5f5f5] text-[22px] max-md:text-[17px] leading-[1.4] font-semibold mb-2 group-hover:text-[#ff4b4b] transition-colors">
                  {item.role}
                </h3>

                <p className="text-[#ff4b4b] text-[18px] max-md:text-[15px] font-medium mb-3">
                  {item.organization}
                </p>

                <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
                  {item.description}
                </p>

              </div>
            </article>

            {/* Divider */}
            {index !== experiences.length - 1 && (
              <div className="border-t border-[#303030] mt-9" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;

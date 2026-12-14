
import { achievements } from "../data/acheivements";

function Achievements() {
  return (
    <section
      id="achievements"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Achievements
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Achievements List */}
      <div className="space-y-5">
        {achievements.map((item, index) => {
          const images = (item.images || []).slice(0, 5);

          return (
            <article
              key={index}
              className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
            >
              <div className="flex gap-6 max-md:flex-col">

                {/* Images - Only rendered when available */}
                {images.length > 0 && (
                  <div className="w-[190px] max-md:w-full flex-shrink-0">
                    <div
                      className={`grid gap-2 ${
                        images.length === 1
                          ? "grid-cols-1"
                          : "grid-cols-2"
                      }`}
                    >
                      {images.map((image, imageIndex) => (
                        <div
                          key={imageIndex}
                          className={`h-[105px] max-md:h-[120px] overflow-hidden rounded-lg border border-[#383838] bg-[#252525] ${
                            images.length === 3 && imageIndex === 0
                              ? "col-span-2"
                              : ""
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${item.title} - Image ${imageIndex + 1}`}
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Achievement Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
                      Achievement {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-[#f5f5f5] text-[20px] max-md:text-[17px] leading-[1.5] font-semibold mb-3 group-hover:text-[#ff4b4b] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
                    {item.description}
                  </p>
                </div>

              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Achievements;
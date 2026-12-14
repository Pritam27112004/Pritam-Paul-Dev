
import { events } from "../data/events";

function Events() {
  return (
    <section
      id="participation"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Events Participated
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {events.map((item, index) => (
          <article
            key={index}
            className="group relative p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            <div className="flex items-start gap-4">

              {/* Event Number */}
              <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-[#ff4b4b]/10 border border-[#ff4b4b]/20 flex items-center justify-center">
                <span className="text-[#ff4b4b] text-[14px] font-semibold">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Event Details */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[#f5f5f5] text-[19px] max-md:text-[17px] font-semibold leading-[1.5] mb-2 group-hover:text-[#ff4b4b] transition-colors">
                  {item.title}
                </h3>

                <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
                  {item.description}
                </p>
              </div>

            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Events;

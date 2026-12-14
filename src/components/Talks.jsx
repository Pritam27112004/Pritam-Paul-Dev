
import { talks } from "../data/talks";

function Talks() {
  return (
    <section
      id="talks"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Talks
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Talks List */}
      <div className="space-y-5">
        {talks.map((talk, index) => (
          <article
            key={index}
            className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            {/* Year */}
            <p className="text-[#ff4b4b] text-[14px] font-bold mb-2">
              {talk.year}
            </p>

            {/* Talk Title */}
            <h3 className="text-[#f5f5f5] text-[20px] max-md:text-[17px] leading-[1.5] font-semibold mb-3 group-hover:text-[#ff4b4b] transition-colors">
              {talk.title}
            </h3>

            {/* Talk Description */}
            <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
              {talk.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Talks;


import { leadership } from "../data/leadership";

function Leadership() {
  return (
    <section
      id="leadership"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Leadership, Operations and Club Activities
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Leadership List */}
      <div className="space-y-5">
        {leadership.map((item, index) => (
          <article
            key={index}
            className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            <h3 className="text-[#ff4b4b] text-[20px] max-md:text-[17px] leading-[1.5] font-bold mb-3">
              {item.role}
            </h3>

            <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.8]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Leadership;

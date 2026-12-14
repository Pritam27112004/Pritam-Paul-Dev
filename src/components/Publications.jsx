
import { publications } from "../data/publications";

function Publications() {
  return (
    <section
      id="publications"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Publications
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Publications List */}
      <div className="space-y-5">
        {publications.map((publication, index) => (
          <article
            key={index}
            className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            {/* Year and Publication Number */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-[#ff4b4b] text-[13px] font-semibold uppercase tracking-wider">
                Publication {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-[#888888] text-[13px]">
                {publication.year}
              </span>
            </div>

            {/* Publication Title */}
            <h3 className="text-[#f5f5f5] text-[20px] max-md:text-[17px] leading-[1.5] font-semibold mb-3 group-hover:text-[#ff4b4b] transition-colors">
              {publication.title}
            </h3>

            {/* Authors */}
            <p className="text-[#bdbdbd] text-[16px] max-md:text-[14px] leading-[1.7] mb-2">
              {publication.authors}
            </p>

            {/* Venue */}
            <p className="text-[#888888] text-[15px] max-md:text-[14px] leading-[1.6]">
              {publication.venue}
            </p>

            {/* Publication Links */}
            {publication.links?.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4 pt-3 border-t border-[#303030]">
                {publication.links.map((link, i) => (
                  <a
                    href={link.url}
                    key={i}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#ff4b4b] hover:text-[#ff6666] text-[14px] font-medium transition-colors"
                  >
                    {link.label}
                    <span className="text-[12px]">↗</span>
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Publications;

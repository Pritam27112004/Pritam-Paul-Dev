
import { courses } from "../data/courses";

function Courses() {
  return (
    <section
      id="courses"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Courses Taken
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-5">
        {courses.map((course, index) => (
          <article
            key={index}
            className="group flex items-start gap-4 p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            {/* Course Number */}
            <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-[#ff4b4b]/10 border border-[#ff4b4b]/20 flex items-center justify-center">
              <span className="text-[#ff4b4b] text-[13px] font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Course Title */}
            <div className="flex-1 min-w-0">
              <h3 className="text-[#f5f5f5] text-[18px] max-md:text-[16px] leading-[1.5] font-semibold group-hover:text-[#ff4b4b] transition-colors">
                {course.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;
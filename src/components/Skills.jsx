
function Skills() {
  const skillCategories = [
    {
      title: "Coursework",
      skills: [
        "Data Structures",
        "Algorithms",
        "Object Oriented Programming",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Machine Learning",
      ],
    },
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "C", "JavaScript", "SQL"],
    },
    {
      title: "Web Frameworks & Development",
      skills: [
        "HTML",
        "CSS",
        "React.js",
        "Tailwind",
        "Bootstrap",
        "Node.js",
        "Express.js",
        "REST API",
      ],
    },
    {
      title: "Data & Machine Learning",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Data Analysis",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Scikit-learn",
        "TensorFlow",
        "ETL",
        "Databricks",
      ],
    },
    {
      title: "Databases",
      skills: ["MySQL", "PostgreSQL", "MongoDB"],
    },
    {
      title: "Tools & Technologies",
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "VS Code",
        "Vercel",
        "Render",
        "Postman",
      ],
    },
    {
      title: "Soft Skills",
      skills: [
        "Leadership",
        "Fast Learner",
        "Team Management",
        "Collaboration",
        "Operational Excellence",
        "Public Speaking",
        "Ownership",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="w-full py-10 max-md:py-7 border-b border-[#303030]"
    >
      {/* Section Heading */}
      <div className="mb-9">
        <h2 className="text-[32px] max-md:text-[27px] leading-tight font-semibold text-[#f5f5f5]">
          Skills
        </h2>

        <div className="w-16 h-[3px] bg-[#ff4b4b] mt-3 rounded-full" />
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-5">
        {skillCategories.map((category, index) => (
          <article
            key={index}
            className="group p-5 max-md:p-4 rounded-xl border border-[#303030] bg-[#1d1d1d] hover:border-[#ff4b4b]/50 transition-all duration-300"
          >
            {/* Category Heading */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 rounded-full bg-[#ff4b4b]" />

              <h3 className="text-[#f5f5f5] text-[19px] max-md:text-[17px] font-semibold group-hover:text-[#ff4b4b] transition-colors">
                {category.title}
              </h3>
            </div>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="px-3 py-2 rounded-lg border border-[#383838] bg-[#252525] text-[#cfcfcf] text-[14px] max-md:text-[13px] font-medium hover:border-[#ff4b4b]/60 hover:text-[#ff4b4b] transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;

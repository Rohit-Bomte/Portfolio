"use client"

import { useEffect, useState } from "react"

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const skillCategories = [
    {
      title: "Data Analysis & Querying",
      skills: ["Python", "SQL", "pandas", "numpy", "Data Cleaning", "Excel"],
      icon: "📈",
    },
    {
      title: "Visualization & Dashboards",
      skills: ["Power BI", "matplotlib", "seaborn", "DAX", "Tableau", "Interactive Reports"],
      icon: "📊",
    },
    {
      title: "Cloud & AI",
      skills: ["Oracle AI", "Generative AI", "MySQL", "BI Tools", "Data Warehousing", "ETL"],
      icon: "☁️",
    },
    {
      title: "Soft Skills",
      skills: ["Problem Solving", "Critical Thinking", "Communication", "Team Collaboration", "Storytelling"],
      icon: "💡",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("skills")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  return (
    <section id="skills" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Technical Toolkit
          </h2>
          <div
            className={`h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 transition-all duration-1000 ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
          ></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group bg-white/5 border border-orange-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer relative overflow-hidden ${hoveredIndex === index ? "shadow-lg shadow-orange-500/30 scale-105" : ""}`}
              style={{
                animation: isVisible ? `slideInUp 0.8s ease-out ${0.1 + index * 0.15}s backwards` : "none",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className={`text-3xl transition-transform duration-300 ${hoveredIndex === index ? "scale-125 rotate-12" : ""}`}
                  >
                    {category.icon}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-orange-300 transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-gradient-to-r from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-full text-sm text-orange-300 hover:border-orange-500 hover:from-orange-500/40 hover:to-red-600/40 transition-all duration-300 cursor-default hover:scale-110 hover:shadow-lg hover:shadow-orange-500/20 hover-lift hover-bright"
                      style={{
                        animation:
                          isVisible && hoveredIndex === index
                            ? `slideInUp 0.5s ease-out ${idx * 0.05}s backwards`
                            : "none",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

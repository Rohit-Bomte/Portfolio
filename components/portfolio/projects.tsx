"use client"

import { useEffect, useState } from "react"

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      title: "Flight Data Analysis",
      description:
        "Analyzed fleet data from 80+ airlines and 30+ aircraft types, identifying cost and operational trends across $100B+ in assets.",
      details:
        "Cleaned and processed 25,000+ entries to enhance data accuracy by 95%. Performed cost estimation, age calculation, status grouping, and correlation analysis with visual insights via bar plots, boxplots, and scatter plots.",
      technologies: ["Python", "SQL", "Cost Analysis"],
      impact: "95% data accuracy enhancement",
      icon: "✈️",
      github: "https://github.com/Rohit-Bomte/Fleet_Data_Analysis",
    },
    {
      title: "HR Analytics: Attrition Factors",
      description:
        "Identified key attrition factors across 1,400+ employee records using correlation matrices and segmentation analysis.",
      details:
        "Conducted KPI-based employee segmentation to understand workforce patterns. Generated predictive insights for retention recommendations, contributing to a 12% improvement in HR retention strategies.",
      technologies: ["Python", "SQL", "Predictive Analytics"],
      impact: "12% improvement in retention recommendations",
      icon: "👥",
      github: "https://github.com/Rohit-Bomte/HR_Attrition",
    },
    {
      title: "Coffee Shop Sales Dashboard",
      description: "Built an advanced Power BI dashboard visualizing daily, hourly, and category-wise sales patterns.",
      details:
        "Delivered actionable insights through calendar heatmaps, store/category comparisons, top 10 product analysis, KPI cards with % change, and dynamic slicers. Uncovered 32% MoM growth and key performance trends across locations and products.",
      technologies: ["Power BI", "DAX", "KPI Dashboards"],
      impact: "32% MoM growth identified",
      icon: "☕",
      github: "https://github.com/Rohit-Bomte/Coffee-Shop-Sales-Analysis",
    },
    {
      title: "Interactive Car Selection Tool",
      description:
        "Developed a comprehensive Power BI dashboard with advanced filtering and drill-through capabilities for car specifications.",
      details:
        "Implemented dynamic filtering logic and drill-through navigation to allow customers to explore detailed car specifications. Successfully reduced customer selection time by 25% through streamlined data navigation.",
      technologies: ["Power BI", "Drill-Through", "Advanced Filtering"],
      impact: "25% reduction in customer selection time",
      icon: "🚗",
      github: "https://github.com/Rohit-Bomte/Car_Analysis_Dashboard",
    },
    {
      title: "Amazon Sales Analysis Dashboard",
      description:
        "Built an interactive Power BI dashboard providing comprehensive analysis of Amazon sales performance with multi-faceted insights.",
      details:
        "Developed KPI cards displaying Year-to-Date, Quarter-to-Date sales, and product counts. Implemented sales trend analysis with monthly and weekly visualizations to identify seasonal patterns and peak periods. Created detailed product and category performance matrices with top 5 product analysis by YTD sales and reviews. Added interactive controls with filters for Product Category and Quarter, allowing drill-down for deeper insights.",
      technologies: ["Power BI", "DAX", "Sales Analytics"],
      impact: "Comprehensive multi-dimensional sales insights",
      icon: "🛒",
      github: "https://github.com/Rohit-Bomte/Amazon-Sales-Performance-Dashboard",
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

    const section = document.getElementById("projects")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  return (
    <section id="projects" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Featured Projects
          </h2>
          <div
            className={`h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 transition-all duration-1000 ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
          ></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(selectedProject === index ? null : index)}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`group relative bg-white/5 border border-orange-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer overflow-hidden ${
                selectedProject === index ? "shadow-2xl shadow-orange-500/40 md:col-span-2" : ""
              } ${hoveredProject === index ? "scale-105" : ""}`}
              style={{
                animation: isVisible ? `slideInUp 0.8s ease-out ${0.1 + index * 0.15}s backwards` : "none",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-full"
                style={{ transition: "transform 0.6s" }}
              ></div>

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <span
                    className={`text-4xl transition-transform duration-300 ${hoveredProject === index ? "scale-125 rotate-12" : ""}`}
                  >
                    {project.icon}
                  </span>
                  <h3 className="text-2xl font-bold text-white flex-1 group-hover:text-orange-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                <p
                  className={`text-gray-400 mb-4 transition-all duration-300 ${selectedProject === index ? "line-clamp-none" : "line-clamp-2"}`}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies
                    .slice(0, selectedProject === index ? project.technologies.length : 2)
                    .map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs text-orange-300 hover:border-orange-500 hover:bg-orange-500/30 transition-all duration-300 hover:scale-110 hover-lift cursor-pointer"
                        style={{
                          animation:
                            selectedProject === index ? `slideInUp 0.4s ease-out ${idx * 0.05}s backwards` : "none",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                </div>

                {selectedProject === index && (
                  <div className="mt-6 pt-6 border-t border-orange-500/20 animate-slideInUp space-y-4">
                    <p className="text-gray-300">{project.details}</p>
                    <div className="bg-gradient-to-r from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-lg p-4 hover:border-orange-500/50 transition-all duration-300 hover-glow">
                      <div className="text-sm text-gray-400 mb-1 uppercase tracking-wider">Key Impact</div>
                      <div className="text-orange-300 font-semibold text-lg">{project.impact}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs text-orange-300 hover:border-orange-500 hover:bg-orange-500/30 transition-all duration-300 hover:scale-110 hover-lift cursor-pointer"
                          style={{
                            animation: `slideInUp 0.4s ease-out ${idx * 0.05}s backwards`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-gradient-to-r from-orange-500/30 to-red-600/30 border border-orange-500/50 rounded-lg text-orange-300 hover:from-orange-500/50 hover:to-red-600/50 hover:border-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 hover-lift hover-scale group"
                    >
                      <svg
                        className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      View on GitHub
                    </a>
                  </div>
                )}
              </div>

              {(hoveredProject === index || selectedProject === index) && (
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl opacity-50"></div>
              )}
            </div>
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <p className="text-gray-500 text-sm">Click any project card to view full details and GitHub link</p>
        </div>
      </div>
    </section>
  )
}

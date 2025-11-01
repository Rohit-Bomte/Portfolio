"use client"

import { useEffect, useState } from "react"

export default function Achievements() {
  const [counts, setCounts] = useState({ datasets: 0, dashboards: 0, insights: 0, accuracy: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("achievements")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const targets = { datasets: 8, dashboards: 5, insights: 17, accuracy: 95 }
    const intervals: { [key: string]: NodeJS.Timeout } = {}

    Object.entries(targets).forEach(([key, target]) => {
      let current = 0
      intervals[key] = setInterval(() => {
        const increment = Math.ceil(target / 20)
        current += increment
        if (current >= target) {
          current = target
          clearInterval(intervals[key])
        }
        setCounts((prev) => ({ ...prev, [key]: current }))
      }, 40)
    })

    return () => Object.values(intervals).forEach((interval) => clearInterval(interval))
  }, [isVisible])

  const achievements = [
    { label: "Industry Datasets Analyzed", value: counts.datasets, suffix: "+", icon: "📊", delay: "0s" },
    { label: "Interactive Dashboards", value: counts.dashboards, suffix: "+", icon: "📈", delay: "0.15s" },
    { label: "Data-Backed Insights", value: counts.insights, suffix: "+", icon: "💡", delay: "0.3s" },
    { label: "Data Accuracy Improvement", value: counts.accuracy, suffix: "%", icon: "✓", delay: "0.45s" },
  ]

  return (
    <section id="achievements" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Key Achievements
          </h2>
          <div
            className={`h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 transition-all duration-1000 ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
          ></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group relative bg-white/5 border border-orange-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer overflow-hidden hover:scale-110 hover:shadow-lg hover:shadow-orange-500/30"
              style={{
                animation: isVisible ? `slideInUp 0.8s ease-out ${achievement.delay} backwards` : "none",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-full"
                style={{ transition: "transform 0.6s" }}
              ></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                    {achievement.icon}
                  </span>
                  <span className="text-xs text-orange-400 font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Target
                  </span>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-orange-500 group-hover:text-orange-300 transition-colors duration-300 mb-2">
                  {achievement.value}
                  {achievement.suffix}
                </div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {achievement.label}
                </div>
              </div>

              {/* Glow effect is dynamic based on hover state */}
            </div>
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <p className="text-gray-500 text-sm">
            Track record of delivering measurable results through data-driven insights
          </p>
        </div>
      </div>
    </section>
  )
}

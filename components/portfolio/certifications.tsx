"use client"

import { useEffect, useState } from "react"

export default function Certifications() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const certifications = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "Aug 2025",
      expires: "Aug 2027",
      icon: "🏅",
      color: "from-red-500 to-orange-600",
      description: "Foundation-level expertise in Oracle Cloud AI services and implementations.",
      credentialLink: "https://drive.google.com/file/d/1zNPT2j_7SfvBsdXChIykXy8uJjWlLo53/view?usp=drive_link",
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle",
      date: "Oct 2025",
      expires: "Oct 2027",
      icon: "🎖️",
      color: "from-orange-500 to-yellow-600",
      description: "Professional-level proficiency in Generative AI technologies and applications.",
      credentialLink: "https://drive.google.com/file/d/1K0tnsEsAzXAjyduKjDgec3kOMo2bWNBo/view?usp=drive_link",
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

    const section = document.getElementById("certifications")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  return (
    <section id="certifications" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Certifications
          </h2>
          <div
            className={`h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 transition-all duration-1000 ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
          ></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className={`group relative bg-white/5 border border-orange-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 overflow-hidden cursor-pointer ${activeIndex === index ? "shadow-2xl shadow-orange-500/40 scale-105" : ""}`}
              style={{
                animation: isVisible ? `slideInUp 0.8s ease-out ${0.2 + index * 0.2}s backwards` : "none",
              }}
            >
              <div
                className={`absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br ${cert.color} opacity-10 rounded-full group-hover:opacity-30 transition-all duration-300`}
              />

              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-full"
                style={{ transition: "transform 0.6s" }}
              ></div>

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <span
                    className={`text-4xl transition-transform duration-300 ${activeIndex === index ? "scale-125 rotate-12" : ""}`}
                  >
                    {cert.icon}
                  </span>
                  <div>
                    <h3
                      className={`text-lg font-bold transition-colors duration-300 ${activeIndex === index ? "text-orange-300" : "text-white"}`}
                    >
                      {cert.title}
                    </h3>
                    <p className="text-sm text-orange-400 mt-2">{cert.issuer}</p>
                  </div>
                </div>

                {activeIndex === index && (
                  <p className="text-sm text-gray-400 mb-4 animate-slideInUp">{cert.description}</p>
                )}

                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-orange-500/20">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Issued</div>
                    <div className="text-sm text-gray-300 group-hover:text-orange-300 transition-colors duration-300">
                      {cert.date}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Expires</div>
                    <div className="text-sm text-gray-300 group-hover:text-orange-300 transition-colors duration-300">
                      {cert.expires}
                    </div>
                  </div>
                </div>

                <a
                  href={cert.credentialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-gradient-to-r from-orange-500/30 to-red-600/30 border border-orange-500/50 rounded-lg text-orange-300 hover:from-orange-500/50 hover:to-red-600/50 hover:border-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 hover-lift hover-scale group"
                >
                  <svg
                    className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  View Credential
                </a>
              </div>

              {activeIndex === index && (
                <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-orange-500/30 rounded-full blur-3xl opacity-50"></div>
              )}
            </div>
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <p className="text-gray-500 text-sm">All certifications are current and verifiable with Oracle</p>
        </div>
      </div>
    </section>
  )
}

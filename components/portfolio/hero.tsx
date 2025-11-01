"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section id="hero" className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative z-10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Profile Image with Enhanced Animation */}
        <div
          className={`inline-block transition-all duration-1000 ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          style={{
            animation: isLoaded ? "slideInUp 0.8s ease-out" : "none",
          }}
        >
          <div className="w-40 h-40 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 p-1 shadow-2xl shadow-orange-500/50 hover:shadow-3xl hover:shadow-orange-500/70 transition-all duration-300 group cursor-pointer">
            <div className="w-full h-full bg-black rounded-xl flex items-center justify-center text-5xl font-bold text-orange-500 group-hover:text-orange-400 transition-colors duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/20 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              <span className="relative z-10">RB</span>
            </div>
          </div>
        </div>

        {/* Name and Title with Staggered Animation */}
        <div
          className={`space-y-4 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{
            animation: isLoaded ? "slideInUp 1s ease-out 0.2s backwards" : "none",
          }}
        >
          <h1 className="text-6xl md:text-7xl font-display font-bold text-white leading-tight italic tracking-wide">
            <span className="inline-block hover:text-orange-500 transition-colors duration-300">Rohit</span>
            <span className="block hover:text-orange-500 transition-colors duration-300">Bomte</span>
          </h1>
          <p className="text-xl text-gray-400 mt-4">
            Turning{" "}
            <span className="text-orange-500 font-semibold hover:text-orange-400 transition-colors duration-300">
              Data into Stories
            </span>
          </p>
          <p className="text-lg text-gray-500 hover:text-gray-400 transition-colors duration-300">
            Data Analyst | Visual Storyteller | Dashboard Designer
          </p>
        </div>

        {/* Stats with Individual Stagger Animation */}
        <div
          className={`grid grid-cols-3 gap-6 py-8 transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          style={{
            animation: isLoaded ? "slideInUp 1.2s ease-out 0.4s backwards" : "none",
          }}
        >
          {[
            { value: "5+", label: "Dashboards Built", delay: "0.5s" },
            { value: "17+", label: "Data Insights", delay: "0.6s" },
            { value: "2", label: "Certifications", delay: "0.7s" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 border border-orange-500/20 rounded-lg p-4 backdrop-blur-sm hover:border-orange-500/50 transition-all duration-300 hover:bg-white/10 group cursor-pointer"
              style={{
                animation: isLoaded ? `slideInUp 1s ease-out ${stat.delay} backwards` : "none",
              }}
            >
              <div className="text-2xl font-bold text-orange-500 group-hover:text-orange-400 transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons with Enhanced Hover Effects */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center pt-4 transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          style={{
            animation: isLoaded ? "slideInUp 1.4s ease-out 0.6s backwards" : "none",
          }}
        >
          <Link
            href="#contact"
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 hover-lift relative group overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-full"
              style={{ transition: "transform 0.6s" }}
            ></div>
            <span className="relative">Get In Touch</span>
          </Link>
          <Link
            href="#projects"
            className="px-8 py-4 border border-orange-500/50 text-white font-semibold rounded-lg hover:bg-orange-500/10 transition-all duration-300 group relative overflow-hidden hover-scale"
          >
            <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative">View My Work</span>
          </Link>
        </div>

        {/* Social Links with Enhanced Animations */}
        <div
          className={`flex justify-center gap-4 pt-6 transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          style={{
            animation: isLoaded ? "slideInUp 1.6s ease-out 0.8s backwards" : "none",
          }}
        >
          {[
            { href: "https://www.linkedin.com/in/rohit-bomte/", icon: "💼", label: "LinkedIn" },
            { href: "https://github.com/Rohit-Bomte", icon: "⚡", label: "GitHub" },
            { href: "https://www.instagram.com/_rohit.2204/", icon: "📷", label: "Instagram" },
            { href: "https://in.pinterest.com/WanderFrame7/", icon: "📌", label: "Pinterest" },
            { href: "mailto:bomterohit@gmail.com", icon: "✉️", label: "Email" },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="w-10 h-10 rounded-full bg-white/5 border border-orange-500/30 flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group relative hover-lift hover-bright"
              style={{
                animation: isLoaded ? `slideInUp 0.8s ease-out ${0.9 + index * 0.1}s backwards` : "none",
              }}
            >
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">{social.icon}</span>
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-orange-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
                {social.label}
              </div>
            </a>
          ))}
        </div>

        {/* Decorative Element */}
        <div className="mt-12 relative h-20 flex items-center justify-center">
          <div className="absolute w-32 h-32 bg-orange-500/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <p className="relative text-gray-500 text-sm">✨ Let&apos;s create something amazing together</p>
        </div>
      </div>
    </section>
  )
}

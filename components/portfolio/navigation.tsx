"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("hero")

  const navItems = [
    { href: "#hero", label: "Home", icon: "🏠" },
    { href: "#about", label: "About", icon: "👤" },
    { href: "#achievements", label: "Achievements", icon: "🏆" },
    { href: "#skills", label: "Skills", icon: "🎓" },
    { href: "#projects", label: "Projects", icon: "📊" },
    { href: "#certifications", label: "Certifications", icon: "🎖️" },
    { href: "#contact", label: "Contact", icon: "✉️" },
  ]

  return (
    <>
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-md bg-black/30 border-b border-orange-500/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center font-bold text-white">
              RB
            </div>
            <div>
              <h1 className="text-white font-bold">Rohit Bomte</h1>
              <p className="text-orange-500 text-sm">Data Analyst</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse mr-2" />
            <span className="text-gray-400 text-sm">Available for work</span>
          </div>
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <div className="hidden lg:fixed right-8 top-1/2 -translate-y-1/2 z-40 lg:flex flex-col gap-4">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className="w-12 h-12 rounded-full bg-white/5 border border-orange-500/30 flex items-center justify-center text-xl hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50 backdrop-blur-sm"
          >
            {item.icon}
          </Link>
        ))}
      </div>
    </>
  )
}

"use client"

import { useEffect, useRef } from "react"

export default function ParticlesBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Create colorful floating particles
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement("div")
      particle.className = "particle"
      const colors = [
        "rgb(255, 69, 0)", // Orange-Red
        "rgb(255, 100, 50)", // Light Orange-Red
        "rgb(220, 50, 50)", // Deep Red
        "rgb(255, 140, 0)", // Dark Orange
      ]
      const randomColor = colors[Math.floor(Math.random() * colors.length)]

      particle.style.cssText = `
        position: fixed;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: ${randomColor};
        border-radius: 50%;
        opacity: ${Math.random() * 0.5 + 0.1};
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float ${Math.random() * 15 + 10}s infinite ease-in-out;
        animation-delay: ${Math.random() * 5}s;
        filter: blur(0.5px);
        box-shadow: 0 0 ${Math.random() * 20 + 10}px ${randomColor};
      `
      container.appendChild(particle)
    }

    const createLightning = () => {
      const lightning = document.createElement("div")
      lightning.className = "lightning-bolt"
      lightning.style.cssText = `
        position: fixed;
        width: 2px;
        height: ${Math.random() * 200 + 100}px;
        background: linear-gradient(180deg, rgba(255, 150, 0, 0.8) 0%, rgba(255, 200, 0, 0.4) 50%, rgba(255, 100, 0, 0) 100%);
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 50}%;
        pointer-events: none;
        animation: lightning-strike 2s ease-in-out infinite;
        animation-delay: ${Math.random() * 3}s;
        filter: blur(1px);
        opacity: 0;
      `
      container.appendChild(lightning)

      setTimeout(() => lightning.remove(), 10000)
    }

    // Create initial lightning bolts
    for (let i = 0; i < 3; i++) {
      setTimeout(createLightning, i * 1000)
    }

    // Periodically create new lightning bolts
    const lightningInterval = setInterval(createLightning, 4000)

    return () => clearInterval(lightningInterval)
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-orange-950/20" />
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/10 via-transparent to-red-950/10 animate-pulse-slow" />
    </div>
  )
}

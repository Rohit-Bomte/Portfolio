"use client"

import type React from "react"
import { useEffect, useState } from "react"

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("contact")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const validateForm = () => {
    const errors: { [key: string]: string } = {}
    if (!formState.name.trim()) errors.name = "Name is required"
    if (!formState.email.trim()) errors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) errors.email = "Invalid email format"
    if (!formState.message.trim()) errors.message = "Message is required"
    return errors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors = validateForm()

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    // Here you would typically send to a backend service
    setSubmitted(true)
    setFormErrors({})
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Let's Connect
          </h2>
          <div
            className={`h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 transition-all duration-1000 ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
          ></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            style={{ animation: isVisible ? "slideInUp 1s ease-out 0.2s backwards" : "none" }}
          >
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => {
                  setFormState({ ...formState, name: e.target.value })
                  if (formErrors.name) setFormErrors({ ...formErrors, name: "" })
                }}
                className={`w-full bg-white/5 border rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none transition-all duration-300 ${
                  formErrors.name
                    ? "border-red-500/50 focus:border-red-500 focus:bg-red-500/5"
                    : "border-orange-500/20 focus:border-orange-500 focus:bg-white/10"
                }`}
                required
              />
              {formErrors.name && <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => {
                  setFormState({ ...formState, email: e.target.value })
                  if (formErrors.email) setFormErrors({ ...formErrors, email: "" })
                }}
                className={`w-full bg-white/5 border rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none transition-all duration-300 ${
                  formErrors.email
                    ? "border-red-500/50 focus:border-red-500 focus:bg-red-500/5"
                    : "border-orange-500/20 focus:border-orange-500 focus:bg-white/10"
                }`}
                required
              />
              {formErrors.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                value={formState.message}
                onChange={(e) => {
                  setFormState({ ...formState, message: e.target.value })
                  if (formErrors.message) setFormErrors({ ...formErrors, message: "" })
                }}
                rows={6}
                className={`w-full bg-white/5 border rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none transition-all duration-300 resize-none ${
                  formErrors.message
                    ? "border-red-500/50 focus:border-red-500 focus:bg-red-500/5"
                    : "border-orange-500/20 focus:border-orange-500 focus:bg-white/10"
                }`}
                required
              />
              {formErrors.message && <p className="text-red-400 text-sm mt-1">{formErrors.message}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold py-4 rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 relative group overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-full"
                style={{ transition: "transform 0.6s" }}
              ></div>
              <span className="relative">{submitted ? "Message Sent! ✓" : "Send Message"}</span>
            </button>
          </form>

          {/* Contact Info */}
          <div className="space-y-8" style={{ animation: isVisible ? "slideInUp 1s ease-out 0.4s backwards" : "none" }}>
            <div className="group bg-white/5 border border-orange-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-orange-500/20">
              <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-orange-300 transition-colors duration-300">
                Get In Touch
              </h3>

              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: "📧",
                    label: "Email",
                    value: "bomterohit@gmail.com",
                    href: "mailto:bomterohit@gmail.com",
                    delay: "0.1s",
                  },
                  { icon: "📱", label: "Phone", value: "+91-9730440574", href: "tel:+919730440574", delay: "0.2s" },
                  { icon: "📍", label: "Location", value: "Nagpur, India", href: null, delay: "0.3s" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 hover:translate-x-2 transition-transform duration-300"
                    style={{
                      animation: isVisible ? `slideInUp 0.6s ease-out ${item.delay} backwards` : "none",
                    }}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className="text-sm text-gray-400">{item.label}</div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-orange-400 hover:text-orange-300 transition-colors font-semibold"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-300 font-semibold">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-orange-500/20">
                <p className="text-sm text-gray-400 mb-4 uppercase tracking-wider">Follow Me</p>
                <div className="flex gap-3">
                  {[
                    { href: "https://www.linkedin.com/in/rohit-bomte/", icon: "💼", label: "LinkedIn" },
                    { href: "https://github.com/Rohit-Bomte", icon: "⚡", label: "GitHub" },
                    { href: "https://www.instagram.com/_rohit.2204/", icon: "📷", label: "Instagram" },
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white/5 border border-orange-500/30 flex items-center justify-center text-lg hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-orange-500/30"
                      title={social.label}
                      style={{
                        animation: isVisible ? `slideInUp 0.6s ease-out ${0.5 + idx * 0.1}s backwards` : "none",
                      }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`mt-20 pt-12 border-t border-orange-500/10 text-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        >
          <p className="text-gray-500 text-sm">© 2025 Rohit Bomte. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}

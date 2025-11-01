"use client"

export default function About() {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-2xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-1 h-96 overflow-hidden group flex items-center justify-center">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 500 400"
                className="w-full h-full group-hover:scale-105 transition-transform duration-500"
              >
                {/* Background */}
                <defs>
                  <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: "#ff6b35", stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: "#c41e3a", stopOpacity: 1 }} />
                  </linearGradient>
                  <linearGradient id="chartGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" style={{ stopColor: "#fbbf24", stopOpacity: 0.8 }} />
                    <stop offset="100%" style={{ stopColor: "#fca5a5", stopOpacity: 0.8 }} />
                  </linearGradient>
                </defs>

                {/* Data visualization bars */}
                <g opacity="0.9">
                  {/* Bar 1 */}
                  <rect x="80" y="220" width="50" height="140" fill="url(#chartGradient)" rx="4" />
                  {/* Bar 2 */}
                  <rect x="160" y="150" width="50" height="210" fill="url(#chartGradient)" rx="4" />
                  {/* Bar 3 */}
                  <rect x="240" y="180" width="50" height="180" fill="#60a5fa" opacity="0.7" rx="4" />
                  {/* Bar 4 */}
                  <rect x="320" y="120" width="50" height="240" fill="#60a5fa" opacity="0.7" rx="4" />
                </g>

                {/* Grid lines */}
                <g stroke="rgba(255,255,255,0.1)" strokeWidth="1">
                  <line x1="60" y1="370" x2="400" y2="370" />
                  <line x1="60" y1="80" x2="60" y2="370" />
                </g>

                {/* Animated dots for data points */}
                <circle cx="105" cy="220" r="4" fill="#fbbf24" opacity="0.8">
                  <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="185" cy="150" r="4" fill="#fbbf24" opacity="0.8">
                  <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="265" cy="180" r="4" fill="#60a5fa" opacity="0.8">
                  <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="345" cy="120" r="4" fill="#60a5fa" opacity="0.8">
                  <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                </circle>

                {/* Connecting line animation */}
                <polyline
                  points="105,220 185,150 265,180 345,120"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">From Media Lead to Data Analyst</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                My unique journey from Media Production to Data Analysis gives me a distinct perspective. I don't just
                query data with Python and SQL or build dashboards in Power BI—I focus on{" "}
                <span className="text-orange-500 font-semibold">how</span> to present findings effectively.
              </p>
              <p className="text-gray-400 leading-relaxed">
                I'm passionate about creating interactive tools that communicate clear stories and drive strategic
                decisions. Currently pursuing my B.Tech in Computer Science (IoT) at GH Raisoni College of Engineering,
                Nagpur with a CGPA of 8.97.
              </p>
            </div>

            {/* Key Points */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/5 border border-orange-500/20 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-orange-500 font-bold mb-1">Data Analyst Intern</div>
                <div className="text-sm text-gray-400">Codons Technologies</div>
              </div>
              <div className="bg-white/5 border border-orange-500/20 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-orange-500 font-bold mb-1">Skills Focus</div>
                <div className="text-sm text-gray-400">Python, SQL, Power BI</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

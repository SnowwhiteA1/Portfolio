"use client"

import { motion } from "framer-motion"

export default function Projects() {

  const projects = [
    {
      title: "Smart Irrigation System",
      description: "IoT-based system using ESP32 and soil moisture sensors that reduces water consumption by 35% with real-time dashboard monitoring.",
      github: "https://github.com/Oscar-hub330/Smart-Irrigation-System-New"
    },
    {
      title: "Civic Alert App",
      description: "Emergency notification app for South African municipalities that reduces alert delivery time from 15 minutes to 30 seconds.",
      github: "https://github.com/yourusername/civic-alert"
    },
    {
      title: "Carbon Footprint AI Calculator",
      description: "AI-powered calculator that analyzes user inputs to suggest personalized reduction strategies with 89% accuracy.",
      github: "https://github.com/SnowwhiteA1/MAISH"
    },
    {
      title: "Projects & Beneficiary Management System",
      description: "Comprehensive management system for tracking projects and beneficiaries with real-time reporting, data analytics, and impact assessment tools.",
      github: "https://github.com/SnowwhiteA1/Project-and-Beneficiaries-Management-Syatem"
    }
  ]

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-20 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-white"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              onClick={() => window.open(project.github, "_blank")}
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      window.open(project.github, "_blank")
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 text-sm font-medium"
                  >
                    GitHub →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
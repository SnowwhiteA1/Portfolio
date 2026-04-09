"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 lg:px-20 bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-10 text-white"
        >
          About Me
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-4 text-white text-lg leading-relaxed"
        >
          <p>
            I'm Tshepiso Makuoa, an ICT graduate from the University of Mpumalanga 
            passionate about software development, Artificial Intelligence, and IoT.
          </p>
          <p>
            I enjoy building innovative solutions that solve real-world problems, 
            from smart irrigation systems to AI-powered applications.
          </p>
          <p>
            My goal is to create technology that makes a positive impact while 
            continuously learning and growing as a developer.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
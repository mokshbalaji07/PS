<motion.section
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="min-h-screen px-20 py-32"
>
"use client"
import { motion } from "framer-motion"

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="min-h-screen px-20 py-32"
    >
      <h2 className="text-5xl font-semibold mb-8">About Me</h2>
      <p className="text-gray-400 max-w-3xl">
        {/* You’ll add text later */}
        Passionate about robotics, mechatronics, and building intelligent systems.
      </p>
    </motion.section>
  )
}

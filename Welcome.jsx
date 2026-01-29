"use client"
import { motion } from "framer-motion"

export default function Welcome() {
  return (
    <section className="h-screen flex flex-col justify-center items-center">
      
      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-7xl font-bold"
      >
        Moksh Balaji
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-gray-400 text-lg"
      >
        Mechatronics Engineer • Robotics • Creator
      </motion.p>

    </section>
  )
}

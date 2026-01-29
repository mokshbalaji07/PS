"use client"
import { motion } from "framer-motion"

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-md px-10 py-4 flex justify-between items-center">
      
      {/* Left */}
      <div className="text-xl font-semibold flex items-center gap-2">
        {/* icon goes here later */}
        Moksh Balaji
      </div>

      {/* Right */}
      <div className="flex gap-8 text-sm">
        {["Home", "Academics", "Projects"].map((item) => (
          <motion.a
            key={item}
            whileHover={{ scale: 1.1 }}
            className="cursor-pointer relative"
          >
            {item}
          </motion.a>
        ))}
      </div>
    </nav>
  )
}

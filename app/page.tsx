"use client"

import { ClickSpark } from "@/components/click-spark"
import Header from "@/components/Header"
import Banner from "@/components/Banner"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Footer from "@/components/Footer"
import Writing from "@/components/Writing"
import { motion } from "framer-motion"
import { useLightMode } from "@/lib/use-light-mode"

const fadeInUp = {
  initial: { 
    opacity: 0, 
    y: 20,
    filter: "blur(10px)"
  },
  animate: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)"
  }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

export default function Home() {
  const [light] = useLightMode()

  return (
    <ClickSpark sparkColor={light ? "#171812" : "#ffffff"} sparkCount={12} sparkRadius={25} duration={500}>
      <div className="site-home min-h-screen bg-black text-white relative">
        <a
          href="/llms.txt"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:block fixed top-6 right-6 z-50 text-xs text-gray-400 hover:text-white border border-white/10 hover:border-white/30 rounded-full px-3 py-1.5 transition-all duration-200"
        >
          Are you an agent?
        </a>
        <Header />

        {/* Main Content */}
        <motion.main 
          className="pt-48 sm:pt-32 max-w-4xl mx-auto px-4 md:px-32"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Banner />
          </motion.div>
          
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Experience />
          </motion.div>

          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Writing />
          </motion.div>
          
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Projects />
          </motion.div>
        </motion.main>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
        >
          <Footer />
        </motion.div>
      </div>
    </ClickSpark>
  )
}

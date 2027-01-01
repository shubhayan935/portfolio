"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import ThemeToggle from "@/components/ThemeToggle"


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    let frame = 0

    const updateScrolled = () => {
      setIsScrolled((previous) => {
        const next = window.scrollY > 50
        return previous === next ? previous : next
      })
    }

    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        updateScrolled()
      })
    }

    updateScrolled()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <motion.header 
      className={`site-header fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[calc(100vw-1rem)] px-0 md:w-[800px] md:px-20 ${
        isScrolled
          ? 'py-0'
          : 'py-4'
      }`}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={`relative font-garnett ${
        isScrolled 
          ? 'backdrop-blur-md backdrop-saturate-150 bg-white/10 rounded-none shadow-xl px-0'
          : 'bg-black px-0'
      }`}>
        {isScrolled && (
          <div className="glass-refraction rounded-none" />
        )}
        {/* Glass shine effect - only when scrolled */}
        {isScrolled && (
          <>
            <div className="absolute inset-0 rounded-none bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          </>
        )}

        <div className={`site-header-content relative flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-0 ${
          isScrolled ? 'scale-95 p-2' : 'scale-100'
        }`}>
          <h1 className={`site-header-title font-medium origin-left text-2xl sm:text-3xl ${
            isScrolled ? 'scale-90' : 'scale-100'
          }`}>
            Shubhayan Srivastava
          </h1>
          <div className="flex gap-2 sm:gap-3">
            <ThemeToggle />
            <a href="https://github.com/shubhayan935" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="cursor-pointer hover:bg-white/10 hover:text-white transition-colors duration-200">
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </Button>
            </a>
            <a href="https://linkedin.com/in/shubhayan935" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="cursor-pointer hover:bg-white/10 hover:text-white transition-colors duration-200">
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </Button>
            </a>
            <a href="https://x.com/Shubhayan935" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="cursor-pointer hover:bg-white/10 hover:text-white transition-colors duration-200">
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </Button>
            </a>
            <a href="mailto:shubhaya@usc.edu" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon" className="cursor-pointer hover:bg-white/10 hover:text-white transition-colors duration-200">
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
                  <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/>
                </svg>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
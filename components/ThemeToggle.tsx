"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLightMode } from "@/lib/use-light-mode"

export default function ThemeToggle() {
  const [light, setLightMode] = useLightMode()

  const toggleTheme = () => setLightMode(!light)

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="cursor-pointer hover:bg-white/10 hover:text-white transition-colors duration-200"
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
    >
      {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  )
}

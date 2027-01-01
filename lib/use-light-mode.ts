"use client"

import { useEffect, useState } from "react"

function readThemeCookie() {
  return document.cookie.match(/(?:^|; *)theme=(light|dark)(?:;|$)/)?.[1]
}

function writeThemeCookie(theme: "light" | "dark") {
  document.cookie = `theme=${theme}; path=/; max-age=31536000; samesite=lax`
}

function transitionTheme(next: boolean) {
  document.documentElement.classList.toggle("light", next)
  writeThemeCookie(next ? "light" : "dark")
}

export function useLightMode() {
  const [light, setLight] = useState(true)

  useEffect(() => {
    const stored = readThemeCookie()
    const enabled = stored !== "dark"
    if (!stored) writeThemeCookie("light")
    document.documentElement.classList.toggle("light", enabled)
    setLight(enabled)

    const observer = new MutationObserver(() => {
      setLight(document.documentElement.classList.contains("light"))
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  const setLightMode = (next: boolean) => {
    transitionTheme(next)
    setLight(next)
  }

  return [light, setLightMode] as const
}

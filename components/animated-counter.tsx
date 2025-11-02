"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

interface AnimatedCounterProps {
  value: number
  duration?: number
  suffix?: string
}

export function AnimatedCounter({ value, duration = 1000, suffix = "" }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const steps = 60
    const stepDuration = duration / steps
    let current = 0

    intervalRef.current = setInterval(() => {
      current += value / steps
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(intervalRef.current)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(intervalRef.current)
  }, [value, duration])

  return (
    <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {displayValue}
      {suffix}
    </motion.span>
  )
}

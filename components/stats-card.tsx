"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"
import { AnimatedCounter } from "./animated-counter"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  label: string
  value: number
  unit: string
  trend: number
  delay?: number
}

export function StatsCard({ label, value, unit, trend, delay = 0 }: StatsCardProps) {
  const isPositive = trend > 0
  const isFavorable = label === "First Response Time" || label === "Mean Time To Resolve" ? !isPositive : isPositive

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 300,
      },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: delay + 0.1,
        duration: 0.4,
      },
    },
  }

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      }}
      whileTap={{ scale: 0.98 }}
      className="bg-card/70 backdrop-blur-md shadow-md hover:shadow-lg border border-border/20 hover:border-border/40 transition-all duration-300 ease-out p-6 rounded-lg group cursor-pointer"
    >
      {/* Header */}
      <motion.div variants={contentVariants} className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-all duration-300 ease-out">
          {label}
        </h3>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.2, type: "spring", stiffness: 300 }}
          className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold",
            isFavorable
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-red-500/20 text-red-400 border border-red-500/30",
          )}
        >
          {isFavorable ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
          <span>{Math.abs(trend)}%</span>
        </motion.div>
      </motion.div>

      {/* Value */}
      <motion.div variants={contentVariants} className="space-y-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.3, type: "spring", stiffness: 300 }}
          className="text-4xl font-bold text-foreground"
        >
          <AnimatedCounter value={value} duration={1200} suffix={unit ? ` ${unit}` : ""} />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.4 }}
          className="text-xs text-muted-foreground"
        >
          {isFavorable ? "Improved" : "Declined"} compared to yesterday
        </motion.p>
      </motion.div>

      <motion.div className="mt-4 h-1 bg-secondary/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{
            delay: delay + 0.5,
            duration: 1,
            ease: "easeOut",
          }}
          className={cn(
            "h-full rounded-full transition-all duration-300 ease-out",
            isFavorable
              ? "bg-gradient-to-r from-green-500 to-emerald-500"
              : "bg-gradient-to-r from-orange-500 to-red-500",
          )}
        />
      </motion.div>
    </motion.div>
  )
}

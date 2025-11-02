"use client"

import { motion } from "framer-motion"
import { statsData } from "@/lib/mock-data"
import { StatsCard } from "./stats-card"

export function QuickStatsPanel() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 300,
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
    >
      {statsData.map((stat, index) => (
        <motion.div key={stat.label} variants={itemVariants}>
          <StatsCard
            label={stat.label}
            value={
              stat.label === "First Response Time"
                ? 4
                : stat.label === "First Contact Resolution"
                  ? 68
                  : stat.label === "Mean Time To Resolve"
                    ? 2
                    : 47
            }
            unit={stat.unit}
            trend={stat.trend}
            delay={index * 0.1}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}

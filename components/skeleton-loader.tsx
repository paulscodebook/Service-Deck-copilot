"use client"

import { motion } from "framer-motion"

export function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card/70 backdrop-blur-md shadow-md border border-border/20 rounded-lg p-6 space-y-4 mb-4"
    >
      <div className="flex justify-between items-start mb-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="h-6 bg-muted/40 rounded-md w-32 inline-block skeleton-loader"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="h-6 w-16 bg-muted/40 rounded-md skeleton-loader"
        />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, staggerChildren: 0.05 }}
        className="space-y-3"
      >
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="skeleton-card-line w-full" />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="skeleton-card-line w-5/6" />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="skeleton-card-line w-4/6" />
      </motion.div>
    </motion.div>
  )
}

export function SkeletonStatCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      className="bg-card/70 backdrop-blur-md shadow-md border border-border/20 rounded-lg p-6 space-y-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="h-5 w-24 bg-muted/40 rounded-md skeleton-loader"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="h-10 w-32 bg-muted/40 rounded-md skeleton-loader"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="h-2 w-20 bg-muted/40 rounded-md skeleton-loader"
      />
    </motion.div>
  )
}

export function SkeletonTableRow() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="flex gap-4 p-4 bg-card/70 backdrop-blur-md shadow-md border border-border/20 rounded-lg mb-3"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.05 }}
        className="h-4 w-16 bg-muted/40 rounded-md skeleton-loader"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="h-4 w-24 bg-muted/40 rounded-md skeleton-loader"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="h-4 w-32 bg-muted/40 rounded-md skeleton-loader flex-1"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="h-4 w-20 bg-muted/40 rounded-md skeleton-loader"
      />
    </motion.div>
  )
}

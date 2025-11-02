"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Activity, Zap, Network } from "lucide-react"

interface MetricsBarProps {
  ticketsProcessed?: number
  avgResolutionTime?: string
  aiConfidence?: number
}

export function MetricsBar({
  ticketsProcessed = 1247,
  avgResolutionTime = "2.4h",
  aiConfidence = 94,
}: MetricsBarProps) {
  const [bedrockStatus, setBedrockStatus] = useState<"connected" | "disconnected">("connected")
  const [n8nStatus, setN8nStatus] = useState<"active" | "inactive">("active")
  const [currentTime, setCurrentTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }),
      )
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const GlowingIndicator = ({ status, label, icon: Icon }: { status: string; label: string; icon: any }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex items-center gap-2"
    >
      <div className="relative">
        {status === "connected" || status === "active" ? (
          <>
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 8px rgba(16, 185, 129, 0.5)",
                  "0 0 16px rgba(16, 185, 129, 0.8)",
                  "0 0 8px rgba(16, 185, 129, 0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-500"
            />
            <div className="relative w-3 h-3 rounded-full bg-emerald-400" />
          </>
        ) : (
          <div className="w-3 h-3 rounded-full bg-red-500" />
        )}
      </div>
      <span className="text-xs font-medium text-foreground">
        {label} {status === "connected" || status === "active" ? "connected" : "disconnected"}
      </span>
    </motion.div>
  )

  return (
    <motion.div
      initial={{ y: 64 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="fixed bottom-0 left-0 right-0 border-t border-border/30 bg-gradient-to-t from-card/90 to-card/70 backdrop-blur-xl z-40"
    >
      <div className="h-16 flex items-center px-8 gap-8 ml-64">
        {/* Left Section: Live Metrics */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-6 flex-1"
        >
          {/* Tickets Processed */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer group">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="group-hover:block hidden"
            >
              <Activity className="w-4 h-4 text-accent" />
            </motion.div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Tickets</div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg font-bold text-foreground"
            >
              {ticketsProcessed.toLocaleString()}
            </motion.div>
          </motion.div>

          {/* Resolution Time */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 pl-6 border-l border-border/30 cursor-pointer group"
          >
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="group-hover:block hidden"
            >
              <Zap className="w-4 h-4 text-yellow-400" />
            </motion.div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Avg Resolution</div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg font-bold text-foreground"
            >
              {avgResolutionTime}
            </motion.div>
          </motion.div>

          {/* AI Confidence */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 pl-6 border-l border-border/30 cursor-pointer"
          >
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">AI Confidence</div>
            <div className="flex items-center gap-2">
              <motion.div className="w-12 h-2 bg-secondary/30 rounded-full overflow-hidden border border-accent/30">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${aiConfidence}%` }}
                  transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full shadow-lg shadow-emerald-500/50"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-sm font-bold text-emerald-400"
              >
                {aiConfidence}%
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Section: AI Status & Time */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-6 ml-auto"
        >
          {/* Bedrock Status */}
          <GlowingIndicator status={bedrockStatus} label="Bedrock" icon={Network} />

          {/* n8n Status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05, type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-center gap-2 pl-6 border-l border-border/30"
          >
            <div className="relative">
              {n8nStatus === "active" ? (
                <>
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 8px rgba(16, 185, 129, 0.5)",
                        "0 0 16px rgba(16, 185, 129, 0.8)",
                        "0 0 8px rgba(16, 185, 129, 0.5)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-500"
                  />
                  <div className="relative w-3 h-3 rounded-full bg-emerald-400" />
                </>
              ) : (
                <div className="w-3 h-3 rounded-full bg-red-500" />
              )}
            </div>
            <span className="text-xs font-medium text-foreground">
              n8n {n8nStatus === "active" ? "active" : "inactive"}
            </span>
          </motion.div>

          {/* Time */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="pl-6 border-l border-border/30 text-xs text-muted-foreground font-mono font-semibold"
          >
            {currentTime}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

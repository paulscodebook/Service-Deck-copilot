"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle2, AlertCircle, Play, XCircle, Terminal, Activity, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface RunbookExecutionModalProps {
  isOpen: boolean
  onClose: () => void
  runbookName: string
}

type ExecutionState = "preview" | "executing" | "completed" | "failed"
type LogLevel = "info" | "success" | "warning" | "error"

interface LogEntry {
  id: string
  message: string
  timestamp: string
  level: LogLevel
}

export function RunbookExecutionModal({ isOpen, onClose, runbookName }: RunbookExecutionModalProps) {
  const [state, setState] = useState<ExecutionState>("preview")
  const [logs, setLogs] = useState<LogEntry[]>([])
  const logsEndRef = useRef<HTMLDivElement>(null)
  const [autoScroll, setAutoScroll] = useState(true)

  const scrollToBottom = () => {
    if (autoScroll && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [logs, autoScroll])

  useEffect(() => {
    if (state === "executing") {
      const logEntries = [
        { message: "Starting runbook execution...", level: "info" as LogLevel },
        { message: "Verifying network connectivity to printer...", level: "info" as LogLevel },
        { message: "Network connectivity: OK", level: "success" as LogLevel },
        { message: "Stopping print spooler service...", level: "info" as LogLevel },
        { message: "Print spooler service: STOPPED", level: "success" as LogLevel },
        { message: "Restarting print spooler service...", level: "info" as LogLevel },
        { message: "Print spooler service: STARTED", level: "success" as LogLevel },
        { message: "Running printer diagnostics...", level: "info" as LogLevel },
        { message: "Diagnostics: PASSED", level: "success" as LogLevel },
        { message: "Configuring printer settings...", level: "info" as LogLevel },
        { message: "Printer configuration: COMPLETE", level: "success" as LogLevel },
        { message: "Testing print queue...", level: "info" as LogLevel },
        { message: "Print queue test: SUCCESSFUL", level: "success" as LogLevel },
        { message: "Runbook execution completed successfully", level: "success" as LogLevel },
      ]

      let index = 0
      const startTime = Date.now()

      const interval = setInterval(() => {
        if (index < logEntries.length) {
          const now = new Date()
          const timestamp = now.toLocaleTimeString("en-US", {
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })

          setLogs((prev) => [
            ...prev,
            {
              id: `log-${Date.now()}-${Math.random()}`,
              message: logEntries[index].message,
              timestamp,
              level: logEntries[index].level,
            },
          ])
          index++
        } else {
          clearInterval(interval)
          setState("completed")
        }
      }, 400)

      return () => clearInterval(interval)
    }
  }, [state])

  if (!isOpen) return null

  const executionSteps = [
    { title: "Restart Printer Service", description: "Stop and restart the Windows print spooler service" },
    {
      title: "Verify Network Configuration",
      description: "Check printer network settings and connectivity",
    },
    { title: "Run Diagnostics", description: "Execute built-in printer self-diagnostic tests" },
    { title: "Configure Drivers", description: "Ensure latest drivers are installed and configured" },
  ]

  const safetyChecks = [
    { item: "Backup current configuration", status: "verified" },
    { item: "User logged out of printer admin", status: "verified" },
    { item: "No active print jobs", status: "verified" },
    { item: "Network connectivity confirmed", status: "warning" },
  ]

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 30,
        stiffness: 300,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.2,
      },
    },
  }

  const logEntryVariants = {
    hidden: { opacity: 0, x: -20, height: 0 },
    visible: {
      opacity: 1,
      x: 0,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  }

  const getLevelStyles = (level: LogLevel) => {
    switch (level) {
      case "success":
        return "text-green-400"
      case "error":
        return "text-destructive"
      case "warning":
        return "text-yellow-400"
      default:
        return "text-muted-foreground"
    }
  }

  const getLevelIcon = (level: LogLevel) => {
    switch (level) {
      case "success":
        return "✓"
      case "error":
        return "✕"
      case "warning":
        return "⚠"
      default:
        return "→"
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-card/70 backdrop-blur-md shadow-2xl border border-border/20 p-6 rounded-lg max-w-2xl max-h-[90vh] overflow-hidden flex flex-col relative z-10"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between pb-6 border-b border-border/20"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/20">
                  <Terminal className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Runbook Execution</h2>
                  <p className="text-sm text-muted-foreground">{runbookName}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-1.5 hover:bg-secondary/50 rounded-md transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </motion.button>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex-1 overflow-y-auto p-6 space-y-6"
            >
              {state === "preview" && (
                <>
                  {/* Execution Preview */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-3"
                  >
                    <h3 className="text-sm font-semibold text-foreground">Execution Preview</h3>
                    <div className="space-y-2">
                      {executionSteps.map((step, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + idx * 0.05 }}
                          whileHover={{ x: 4 }}
                          className="glass-panel p-3 border-l-2 border-accent/50 hover:border-accent transition-all duration-300 ease-out cursor-pointer"
                        >
                          <p className="font-medium text-sm text-foreground">{step.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Safety Checks */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-3"
                  >
                    <h3 className="text-sm font-semibold text-foreground">Safety Checks</h3>
                    <div className="space-y-2">
                      {safetyChecks.map((check, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + idx * 0.05 }}
                          className="flex items-center gap-3 glass-panel p-3"
                        >
                          {check.status === "verified" ? (
                            <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                          )}
                          <span
                            className={cn(
                              "text-sm",
                              check.status === "verified" ? "text-foreground" : "text-yellow-400",
                            )}
                          >
                            {check.item}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}

              {(state === "executing" || state === "completed" || state === "failed") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <Terminal className="w-4 h-4" />
                      Execution Logs
                    </h3>
                    {state === "executing" && (
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                        className="flex items-center gap-1 text-xs text-accent"
                      >
                        <Activity className="w-3 h-3" />
                        Running
                      </motion.div>
                    )}
                  </div>

                  {/* Live Logs Display */}
                  <div className="glass-panel p-4 space-y-1 h-64 overflow-y-auto bg-secondary/10 border-l-2 border-accent/50 font-mono text-xs">
                    <AnimatePresence mode="popLayout">
                      {logs.length === 0 ? (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-muted-foreground">
                          Waiting for execution...
                        </motion.p>
                      ) : (
                        logs.map((log) => (
                          <motion.div
                            key={log.id}
                            variants={logEntryVariants}
                            initial="hidden"
                            animate="visible"
                            exit={{ opacity: 0, x: -20 }}
                            className={cn("flex items-start gap-2", getLevelStyles(log.level))}
                          >
                            <span className="flex-shrink-0 mt-0.5">{getLevelIcon(log.level)}</span>
                            <div className="flex-1 min-w-0">
                              <span className="text-muted-foreground">[{log.timestamp}]</span>
                              <span className="ml-2">{log.message}</span>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                    <div ref={logsEndRef} />
                  </div>

                  {/* Auto-scroll Toggle */}
                  {logs.length > 0 && (
                    <motion.button
                      onClick={() => setAutoScroll(!autoScroll)}
                      className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      whileHover={{ x: 2 }}
                    >
                      <ChevronDown className="w-3 h-3" />
                      {autoScroll ? "Auto-scroll enabled" : "Auto-scroll disabled"}
                    </motion.button>
                  )}
                </motion.div>
              )}

              {state === "completed" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel p-4 border-l-2 border-green-500/50 bg-green-500/10 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <p className="font-semibold text-green-400">Execution Completed Successfully</p>
                  </div>
                  <p className="text-sm text-foreground">All runbook steps executed without errors</p>
                </motion.div>
              )}

              {state === "failed" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel p-4 border-l-2 border-destructive/50 bg-destructive/10 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-destructive" />
                    <p className="font-semibold text-destructive">Execution Failed</p>
                  </div>
                  <p className="text-sm text-foreground">An error occurred during execution. Review logs above.</p>
                </motion.div>
              )}
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="pt-6 border-t border-border/20 flex gap-3"
            >
              {state === "preview" && (
                <>
                  <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      onClick={() => setState("executing")}
                      className="w-full bg-accent hover:bg-accent/80 text-accent-foreground"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Execute
                    </Button>
                  </motion.div>
                </>
              )}

              {(state === "completed" || state === "failed") && (
                <>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      onClick={() => {
                        setState("preview")
                        setLogs([])
                      }}
                      variant="outline"
                      className="w-full"
                    >
                      Run Again
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button onClick={onClose} className="w-full bg-accent hover:bg-accent/80 text-accent-foreground">
                      Close
                    </Button>
                  </motion.div>
                </>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

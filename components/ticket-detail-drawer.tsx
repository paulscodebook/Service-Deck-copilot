"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Mail, MessageCircle, Clock, Tag, User, AlertCircle, CheckCircle2, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { mockTickets } from "@/lib/mock-data"

interface TicketDetailDrawerProps {
  ticketId: string | null
  onClose: () => void
}

export function TicketDetailDrawer({ ticketId, onClose }: TicketDetailDrawerProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>("overview")

  const ticket = mockTickets.find((t) => t.id === ticketId)

  if (!ticket) return null

  const priorityIcons: Record<string, React.ReactNode> = {
    Critical: <AlertCircle className="w-4 h-4" />,
    High: <Zap className="w-4 h-4" />,
    Medium: <Tag className="w-4 h-4" />,
    Low: <CheckCircle2 className="w-4 h-4" />,
  }

  const priorityColors: Record<string, string> = {
    Critical: "bg-destructive/20 text-destructive border-destructive/30",
    High: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Low: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  }

  const statusColors: Record<string, string> = {
    "In Progress": "bg-accent/20 text-accent border-accent/30",
    Unassigned: "bg-muted/30 text-muted-foreground border-muted/30",
    "Pending Approval": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Resolved: "bg-green-500/20 text-green-400 border-green-500/30",
    "On Hold": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  }

  const categoryEmojis: Record<string, string> = {
    Network: "🌐",
    Hardware: "⚙️",
    Software: "💾",
  }

  const containerVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 30,
        stiffness: 300,
      },
    },
    exit: {
      x: "100%",
      opacity: 0,
      transition: {
        type: "spring",
        damping: 30,
        stiffness: 300,
      },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 0.3,
      },
    },
  }

  const sectionVariants = {
    collapsed: { height: 0, opacity: 0, overflow: "hidden" },
    expanded: {
      height: "auto",
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
  }

  return (
    <AnimatePresence>
      {ticketId && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed right-0 top-0 h-screen w-96 bg-card/70 backdrop-blur-md border-l border-border/20 z-50 flex flex-col overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <motion.div
            variants={contentVariants}
            className="flex items-center justify-between p-6 border-b border-border/20 bg-gradient-to-r from-accent/5 to-transparent"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2 py-1 rounded bg-accent/20 text-accent">{ticket.id}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Ticket Details</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </motion.button>
          </motion.div>

          {/* Content */}
          <motion.div variants={contentVariants} className="flex-1 overflow-y-auto p-6 space-y-4">
            {/* Priority & Status Bar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-3"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground">Priority</p>
                <Badge
                  variant="outline"
                  className={cn("border w-full justify-center", priorityColors[ticket.priority])}
                >
                  <span className="mr-1">{priorityIcons[ticket.priority]}</span>
                  {ticket.priority}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground">Status</p>
                <Badge variant="outline" className={cn("border w-full justify-center", statusColors[ticket.status])}>
                  {ticket.status}
                </Badge>
              </div>
            </motion.div>

            {/* Confidence Score */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="space-y-2 p-4 rounded-lg bg-secondary/30 border border-border/20"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-muted-foreground">AI Confidence</p>
                <span className="text-sm font-bold text-accent">{ticket.confidence}%</span>
              </div>
              <div className="w-full h-2 bg-secondary/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${ticket.confidence}%` }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
                />
              </div>
            </motion.div>

            {/* Overview Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <motion.button
                onClick={() => setExpandedSection(expandedSection === "overview" ? null : "overview")}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                whileHover={{ x: 4 }}
              >
                <p className="text-sm font-semibold text-foreground">Overview</p>
                <motion.span
                  animate={{ rotate: expandedSection === "overview" ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </motion.button>

              <motion.div
                variants={sectionVariants}
                initial="collapsed"
                animate={expandedSection === "overview" ? "expanded" : "collapsed"}
                className="space-y-3 p-3 bg-secondary/20 rounded-lg"
              >
                {/* Source */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {ticket.source === "Email" ? (
                      <Mail className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <MessageCircle className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Source</p>
                    <p className="text-sm text-foreground">{ticket.source}</p>
                  </div>
                </div>

                {/* Category */}
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{categoryEmojis[ticket.category]}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">Category</p>
                    <p className="text-sm text-foreground">{ticket.category}</p>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Created</p>
                    <p className="text-sm text-foreground">{ticket.timestamp}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Assignment Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="space-y-2"
            >
              <motion.button
                onClick={() => setExpandedSection(expandedSection === "assignment" ? null : "assignment")}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                whileHover={{ x: 4 }}
              >
                <p className="text-sm font-semibold text-foreground">Assignment</p>
                <motion.span
                  animate={{ rotate: expandedSection === "assignment" ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </motion.button>

              <motion.div
                variants={sectionVariants}
                initial="collapsed"
                animate={expandedSection === "assignment" ? "expanded" : "collapsed"}
                className="space-y-3 p-3 bg-secondary/20 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Assigned Agent</p>
                    <p className="text-sm font-medium text-foreground">{ticket.agent}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Actions Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <motion.button
                onClick={() => setExpandedSection(expandedSection === "actions" ? null : "actions")}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                whileHover={{ x: 4 }}
              >
                <p className="text-sm font-semibold text-foreground">Quick Actions</p>
                <motion.span
                  animate={{ rotate: expandedSection === "actions" ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </motion.button>

              <motion.div
                variants={sectionVariants}
                initial="collapsed"
                animate={expandedSection === "actions" ? "expanded" : "collapsed"}
                className="space-y-2 p-3"
              >
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                  <Button className="w-full bg-accent/20 hover:bg-accent/30 text-accent border border-accent/30 text-sm">
                    View Full Conversation
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                  <Button className="w-full bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 text-sm">
                    Mark as Resolved
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Footer */}
          <motion.div
            variants={contentVariants}
            className="p-4 border-t border-border/20 bg-gradient-to-r from-secondary/10 to-transparent"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="w-full bg-accent hover:bg-accent/80 text-accent-foreground">
                View AI Recommendation
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

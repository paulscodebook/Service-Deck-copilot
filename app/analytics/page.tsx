"use client"

import type React from "react"

import { motion } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const ticketVolumeData = [
  { date: "Mon", volume: 42, resolved: 38 },
  { date: "Tue", volume: 55, resolved: 48 },
  { date: "Wed", volume: 48, resolved: 44 },
  { date: "Thu", volume: 61, resolved: 56 },
  { date: "Fri", volume: 58, resolved: 52 },
  { date: "Sat", volume: 35, resolved: 33 },
  { date: "Sun", volume: 28, resolved: 26 },
]

const metricsData = [
  { date: "Mon", frt: 4.2, fcr: 65, mttr: 2.3 },
  { date: "Tue", frt: 3.9, fcr: 67, mttr: 2.1 },
  { date: "Wed", frt: 4.1, fcr: 66, mttr: 2.2 },
  { date: "Thu", frt: 3.7, fcr: 69, mttr: 2.0 },
  { date: "Fri", frt: 3.5, fcr: 68, mttr: 1.9 },
  { date: "Sat", frt: 4.3, fcr: 64, mttr: 2.4 },
  { date: "Sun", frt: 4.0, fcr: 65, mttr: 2.2 },
]

const categoryData = [
  { name: "Network", value: 35, percentage: 35 },
  { name: "Hardware", value: 28, percentage: 28 },
  { name: "Software", value: 22, percentage: 22 },
  { name: "Security", value: 15, percentage: 15 },
]

const categoryColors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b"]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card/70 backdrop-blur-md shadow-md border border-border/20 rounded-lg p-3 text-xs"
      >
        <p className="text-foreground font-semibold">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </motion.div>
    )
  }
  return null
}

const ChartContainer = ({ children, delay }: { children: React.ReactNode; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
    className="bg-card/70 backdrop-blur-md shadow-md border border-border/20 hover:border-border/40 rounded-lg p-6 transition-all duration-300"
  >
    {children}
  </motion.div>
)

export default function AnalyticsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col ml-64">
        <AppHeader />
        <main className="flex-1 overflow-auto mt-16 p-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto space-y-8"
          >
            {/* Header */}
            <motion.div variants={itemVariants}>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl font-bold text-foreground mb-2"
              >
                Analytics
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground"
              >
                Performance metrics for the last 7 days
              </motion.p>
            </motion.div>

            {/* Ticket Volume Chart */}
            <ChartContainer delay={0.3}>
              <motion.div variants={itemVariants}>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="text-lg font-semibold text-foreground mb-6"
                >
                  Ticket Volume & Resolution
                </motion.h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={ticketVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                    <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    <Line
                      type="monotone"
                      dataKey="volume"
                      stroke="#9333ea"
                      strokeWidth={2}
                      dot={{ fill: "#9333ea", r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Total Volume"
                    />
                    <Line
                      type="monotone"
                      dataKey="resolved"
                      stroke="#22c55e"
                      strokeWidth={2}
                      dot={{ fill: "#22c55e", r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Resolved"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            </ChartContainer>

            {/* Metrics Comparison */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* FRT & FCR */}
              <ChartContainer delay={0.45}>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg font-semibold text-foreground mb-6"
                >
                  FRT & FCR Trend
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.55, duration: 0.5 }}
                >
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={metricsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                      <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ paddingTop: "20px" }} />
                      <Line
                        type="monotone"
                        dataKey="frt"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: "#3b82f6", r: 3 }}
                        name="FRT (min)"
                      />
                      <Line
                        type="monotone"
                        dataKey="fcr"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={{ fill: "#10b981", r: 3 }}
                        name="FCR (%)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </motion.div>
              </ChartContainer>

              {/* MTTR */}
              <ChartContainer delay={0.55}>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-lg font-semibold text-foreground mb-6"
                >
                  Mean Time To Resolve
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.65, duration: 0.5 }}
                >
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={metricsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                      <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="mttr" fill="#ec4899" name="MTTR (hours)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </ChartContainer>
            </motion.div>

            {/* Category Distribution */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ChartContainer delay={0.65}>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-lg font-semibold text-foreground mb-6"
                >
                  Ticket Categories
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.75, duration: 0.5 }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                      <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Count" />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </ChartContainer>

              {/* Category Pie Chart */}
              <ChartContainer delay={0.75}>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-lg font-semibold text-foreground mb-6"
                >
                  Distribution
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.85, duration: 0.5 }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={categoryColors[index]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="mt-4 space-y-2"
                >
                  {categoryData.map((cat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + idx * 0.05 }}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <motion.div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: categoryColors[idx] }}
                          whileHover={{ scale: 1.3 }}
                        />
                        <span className="text-foreground">{cat.name}</span>
                      </div>
                      <span className="text-muted-foreground">{cat.percentage}%</span>
                    </motion.div>
                  ))}
                </motion.div>
              </ChartContainer>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}

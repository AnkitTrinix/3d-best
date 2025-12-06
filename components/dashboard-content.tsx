"use client"

import { motion } from "framer-motion"
import { Activity, Clock, CheckCircle, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"

const kpis = [
  { label: "Active Projects", value: "24", change: "+12%", icon: Activity, trend: "up" },
  { label: "Tasks Overdue", value: "3", change: "-8%", icon: Clock, trend: "down" },
  { label: "Uptime", value: "99.9%", change: "+0.1%", icon: CheckCircle, trend: "up" },
]

const recentActivity = [
  { action: "Workflow deployed", project: "Marketing Automation", time: "2 min ago", status: "success" },
  { action: "New team member", project: "Engineering", time: "15 min ago", status: "info" },
  { action: "Alert triggered", project: "Sales Pipeline", time: "1 hour ago", status: "warning" },
  { action: "Report generated", project: "Analytics", time: "2 hours ago", status: "success" },
  { action: "Integration added", project: "Slack Connector", time: "3 hours ago", status: "success" },
]

export function DashboardContent() {
  return (
    <div className="px-6 md:px-12 py-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <span className="font-mono text-xs tracking-widest text-accent mb-4 block">DASHBOARD PREVIEW</span>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
          Your command <span className="italic">center</span>
        </h1>
        <p className="font-mono text-sm text-muted-foreground max-w-xl mx-auto">
          Everything you need to monitor, manage, and optimize your workflows in one place.
        </p>
      </motion.div>

      {/* Dashboard Mock */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-6xl mx-auto border border-border bg-card"
      >
        {/* Dashboard Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-destructive" />
              <span className="w-3 h-3 rounded-full bg-chart-3" />
              <span className="w-3 h-3 rounded-full bg-chart-2" />
            </div>
            <span className="font-mono text-xs text-muted-foreground">Dashboard — My Workspace</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">Live Preview</span>
        </div>

        {/* KPI Row */}
        <div className="grid md:grid-cols-3 border-b border-border">
          {kpis.map((kpi, index) => (
            <div key={kpi.label} className={`p-6 ${index !== kpis.length - 1 ? "md:border-r border-border" : ""}`}>
              <div className="flex items-center justify-between mb-4">
                <kpi.icon className="w-5 h-5 text-muted-foreground" />
                <span className={`font-mono text-xs ${kpi.trend === "up" ? "text-chart-2" : "text-chart-5"}`}>
                  {kpi.change}
                </span>
              </div>
              <p className="font-sans text-3xl md:text-4xl mb-1">{kpi.value}</p>
              <p className="font-mono text-xs text-muted-foreground">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Chart Placeholder & Activity */}
        <div className="grid md:grid-cols-2">
          {/* Chart */}
          <div className="p-6 md:border-r border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-xs tracking-widest text-muted-foreground">WORKFLOW ACTIVITY</h3>
              <TrendingUp className="w-4 h-4 text-accent" />
            </div>
            <div className="h-48 flex items-end justify-between gap-2">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 80].map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex-1 bg-accent/20 hover:bg-accent/40 transition-colors"
                />
              ))}
            </div>
            <div className="flex justify-between mt-4">
              <span className="font-mono text-xs text-muted-foreground">Jan</span>
              <span className="font-mono text-xs text-muted-foreground">Dec</span>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="p-6">
            <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-6">RECENT ACTIVITY</h3>
            <div className="space-y-4">
              {recentActivity.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      item.status === "success" ? "bg-chart-2" : item.status === "warning" ? "bg-chart-3" : "bg-accent"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs truncate">{item.action}</p>
                    <p className="font-mono text-xs text-muted-foreground">{item.project}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-center mt-16"
      >
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-mono text-sm tracking-wider hover:bg-accent transition-colors duration-300"
        >
          GET FULL ACCESS
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  )
}

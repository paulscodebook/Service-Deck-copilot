"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { TicketInbox } from "@/components/ticket-inbox"
import { TicketDetailDrawer } from "@/components/ticket-detail-drawer"
import { QuickStatsPanel } from "@/components/quick-stats-panel"
import { MetricsBar } from "@/components/metrics-bar"

export default function Home() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null)

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col ml-64">
        <AppHeader />
        <main className="flex-1 overflow-auto p-8 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="mb-2">
              <h1 className="text-4xl font-semibold text-foreground">Tickets</h1>
              <p className="text-muted-foreground text-sm mt-1">
                Manage and resolve support requests with AI assistance
              </p>
            </div>
            <div className="mt-8">
              <QuickStatsPanel />
            </div>
            <div className="mt-8">
              <TicketInbox onSelectTicket={setSelectedTicket} />
            </div>
          </div>
        </main>
      </div>
      <TicketDetailDrawer ticketId={selectedTicket} onClose={() => setSelectedTicket(null)} />
      <MetricsBar />
    </div>
  )
}

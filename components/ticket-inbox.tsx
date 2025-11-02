"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, Mail, MessageCircle } from "lucide-react"
import { mockTickets } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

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

const categoryIcons: Record<string, string> = {
  Network: "🌐",
  Hardware: "⚙️",
  Software: "💾",
}

interface TicketInboxProps {
  onSelectTicket: (ticketId: string) => void
}

export function TicketInbox({ onSelectTicket }: TicketInboxProps) {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null)

  const handleSelectTicket = (ticketId: string) => {
    setSelectedTicket(ticketId)
    onSelectTicket(ticketId)
  }

  return (
    <div className="bg-card/70 backdrop-blur-md shadow-md border border-border/20 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Ticket Inbox</h2>
        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
          {mockTickets.length} Active
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border/20 hover:bg-transparent">
              <TableHead className="text-muted-foreground">ID</TableHead>
              <TableHead className="text-muted-foreground">Source</TableHead>
              <TableHead className="text-muted-foreground">Category</TableHead>
              <TableHead className="text-muted-foreground">Priority</TableHead>
              <TableHead className="text-muted-foreground">Agent</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground text-right">Confidence</TableHead>
              <TableHead className="text-muted-foreground">Time</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                onClick={() => handleSelectTicket(ticket.id)}
                className={cn(
                  "border-border/20 transition-all duration-300 ease-out cursor-pointer",
                  selectedTicket === ticket.id
                    ? "bg-accent/10 border-accent/30"
                    : "hover:bg-secondary/30 border-border/10",
                )}
              >
                <TableCell className="font-mono text-sm font-semibold text-accent">{ticket.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {ticket.source === "Email" ? (
                      <Mail className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <MessageCircle className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className="text-sm text-foreground">{ticket.source}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">
                    {categoryIcons[ticket.category as keyof typeof categoryIcons]} {ticket.category}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border", priorityColors[ticket.priority])}>
                    {ticket.priority}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-foreground">{ticket.agent}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border", statusColors[ticket.status])}>
                    {ticket.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-12 h-2 bg-secondary/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
                        style={{ width: `${ticket.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-semibold text-accent">{ticket.confidence}%</span>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{ticket.timestamp}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-accent/20">
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

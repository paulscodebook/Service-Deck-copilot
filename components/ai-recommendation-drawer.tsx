"use client"

import { useState } from "react"
import { X, ThumbsUp, ThumbsDown, Edit, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

interface AIRecommendationDrawerProps {
  ticketId: string | null
  onClose: () => void
}

export function AIRecommendationDrawer({ ticketId, onClose }: AIRecommendationDrawerProps) {
  const [actionState, setActionState] = useState<"view" | "edit" | "pending">("view")

  if (!ticketId) return null

  const recommendedResponse =
    "The user is experiencing connectivity issues with their network printer. Based on the ticket details, I recommend restarting the print spooler service and checking the network configuration. If the issue persists, we should reinstall the printer drivers."

  const citations = [
    {
      title: "Network Printer Troubleshooting SOP",
      steps: [
        "Verify network connectivity to the printer",
        "Restart the print spooler service",
        "Check printer configuration settings",
        "Reinstall printer drivers if necessary",
      ],
    },
    {
      title: "Hardware Configuration Guide",
      steps: ["Confirm hardware compatibility", "Update BIOS to latest version", "Test with diagnostic tools"],
    },
  ]

  return (
    <div
      className={cn(
        "fixed right-0 top-0 h-screen transition-all duration-300 ease-out z-40",
        ticketId ? "w-96" : "w-0",
      )}
    >
      <div
        className={cn(
          "bg-card/70 backdrop-blur-md border border-border/20 rounded-none h-full flex flex-col overflow-hidden",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/20">
          <div>
            <h3 className="font-semibold text-foreground">AI Recommendation</h3>
            <p className="text-xs text-muted-foreground">{ticketId}</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-secondary/50 rounded-md transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Confidence Score */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground">Confidence Score</label>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-secondary/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
                  style={{ width: "92%" }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-accent">92%</span>
            </div>
            <p className="text-xs text-muted-foreground">High confidence in this recommendation</p>
          </div>

          {/* AI Draft Response */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground">AI Draft Response</label>
            <div className="glass-panel p-3 text-sm text-foreground leading-relaxed border-l-2 border-accent/50">
              {recommendedResponse}
            </div>
          </div>

          {/* Reasoning */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground">Reasoning</label>
            <div className="glass-panel p-3 text-xs text-muted-foreground space-y-2">
              <p>• Ticket analysis indicates network connectivity issue</p>
              <p>• Pattern matching with 1,247 similar resolved cases (89% resolution rate)</p>
              <p>• Recommended SOP matches ticket category and priority level</p>
            </div>
          </div>

          {/* SOP Citations */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground">SOP Citations</label>
            <Accordion type="single" collapsible className="space-y-2">
              {citations.map((citation, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="glass-panel border-0">
                  <AccordionTrigger className="hover:no-underline py-2 px-3 text-sm font-medium text-foreground">
                    {citation.title}
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-3">
                    <ol className="space-y-1 list-decimal list-inside text-xs text-muted-foreground">
                      {citation.steps.map((step, sidx) => (
                        <li key={sidx} className="text-foreground/80">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 border-t border-border/20 space-y-2">
          <div className="flex gap-2">
            <Button
              onClick={() => setActionState(actionState === "view" ? "pending" : "view")}
              className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30"
              variant="outline"
            >
              <ThumbsUp className="w-4 h-4 mr-2" />
              Approve
            </Button>
            <Button
              onClick={() => setActionState(actionState === "view" ? "edit" : "view")}
              variant="outline"
              className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/30"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              <ThumbsDown className="w-4 h-4 mr-2" />
              Reject
            </Button>
          </div>

          {actionState === "pending" && (
            <div className="glass-panel p-3 text-sm text-green-400 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span>Pending your approval...</span>
            </div>
          )}

          {actionState === "edit" && (
            <textarea
              className="w-full h-24 bg-secondary/30 border border-border/30 rounded-md p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
              placeholder="Edit the response here..."
              defaultValue={recommendedResponse}
            />
          )}

          {actionState !== "view" && (
            <Button className="w-full bg-accent hover:bg-accent/80 text-accent-foreground">
              <Send className="w-4 h-4 mr-2" />
              {actionState === "edit" ? "Send Edited Response" : "Send"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

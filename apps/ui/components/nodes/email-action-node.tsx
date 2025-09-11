"use client"

import React from 'react'
import { Handle, Position } from '@xyflow/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Mail, Activity, Settings, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmailActionData {
  recipient?: string
  subject?: string
  template?: string
  gmailConnected?: boolean
  label?: string
  configured?: boolean
}

interface EmailActionNodeProps {
  data?: EmailActionData
  selected?: boolean
}

export function EmailActionNode({ data, selected }: EmailActionNodeProps) {
  const isConfigured = data?.configured || false
  const gmailConnected = data?.gmailConnected || false
  const recipient = data?.recipient || 'self'
  const subject = data?.subject

  return (
    <div className={`min-w-[280px] ${selected ? 'ring-2 ring-primary' : ''}`}>
      {/* Input Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-accent border-2 border-background"
        style={{ left: -6 }}
      />
      
      <Card className="shadow-lg border-2 border-accent/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-md bg-accent">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm flex items-center gap-2">
                  Send Email
                  <Badge variant="outline" className="text-xs">
                    <Activity className="h-3 w-3 mr-1" />
                    Action
                  </Badge>
                </CardTitle>
                <CardDescription className="text-xs">
                  Send email notifications
                </CardDescription>
              </div>
            </div>
            <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
              <Settings className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {isConfigured ? (
            <div className="space-y-2">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Gmail Status</span>
                  <Badge 
                    variant={gmailConnected ? "default" : "destructive"} 
                    className="text-xs"
                  >
                    {gmailConnected ? 'Connected' : 'Not Connected'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Recipient</span>
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span className="text-xs">{recipient}</span>
                  </div>
                </div>
                {subject && (
                  <div className="mt-2 p-2 bg-muted rounded text-xs">
                    <div className="text-muted-foreground mb-1">Subject</div>
                    <div className="truncate">
                      {subject}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div className={`h-2 w-2 rounded-full ${gmailConnected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></div>
                <span className={`text-xs ${gmailConnected ? 'text-green-600' : 'text-yellow-600'}`}>
                  {gmailConnected ? 'Ready' : 'Setup Required'}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <Mail className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground">
                Click to configure email settings
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
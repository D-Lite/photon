"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Zap, 
  Mail, 
  Database, 
  Webhook, 
  MessageSquare,
  Coins,
  Activity,
  Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NodePaletteProps {
  onAddNode: (type: string, position: { x: number; y: number }) => void
  className?: string
}

const triggerNodes = [
  {
    type: 'transactionTrigger',
    title: 'Transaction Monitor',
    description: 'Monitor wallet transactions',
    icon: Coins,
    category: 'trigger'
  },
  {
    type: 'contractTrigger',
    title: 'Smart Contract',
    description: 'Monitor contract events',
    icon: Activity,
    category: 'trigger',
    disabled: true
  },
]

const actionNodes = [
  {
    type: 'emailAction',
    title: 'Send Email',
    description: 'Send email notifications',
    icon: Mail,
    category: 'action'
  },
  {
    type: 'webhookAction',
    title: 'Webhook',
    description: 'Send HTTP requests',
    icon: Webhook,
    category: 'action',
    disabled: true
  },
  {
    type: 'databaseAction',
    title: 'Database',
    description: 'Store data in database',
    icon: Database,
    category: 'action',
    disabled: true
  },
  {
    type: 'discordAction',
    title: 'Discord Message',
    description: 'Send Discord notifications',
    icon: MessageSquare,
    category: 'action',
    disabled: true
  },
]

export function NodePalette({ onAddNode, className }: NodePaletteProps) {
  const handleDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  const handleAddNode = (nodeType: string) => {
    // Add node at center of canvas
    onAddNode(nodeType, { x: 250, y: 100 })
  }

  return (
    <div className={cn("w-80 h-full border-r bg-background overflow-y-auto", className)}>
      <div className="p-4 space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Node Palette</h3>
          <p className="text-sm text-muted-foreground">
            Drag nodes to canvas or click to add
          </p>
        </div>

        <Separator />

        {/* Trigger Nodes */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <h4 className="font-medium">Triggers</h4>
            <Badge variant="secondary" className="text-xs">
              {triggerNodes.filter(n => !n.disabled).length}
            </Badge>
          </div>
          <div className="space-y-2">
            {triggerNodes.map((node) => (
              <Card
                key={node.type}
                className={cn(
                  "cursor-pointer hover:bg-accent/50 transition-colors",
                  node.disabled && "opacity-50 cursor-not-allowed"
                )}
                draggable={!node.disabled}
                onDragStart={(e) => handleDragStart(e, node.type)}
                onClick={() => !node.disabled && handleAddNode(node.type)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 rounded-md bg-primary/10">
                        <node.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-medium">{node.title}</h5>
                          {node.disabled && (
                            <Badge variant="outline" className="text-xs">
                              Soon
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {node.description}
                        </p>
                      </div>
                    </div>
                    {!node.disabled && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddNode(node.type)
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Action Nodes */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            <h4 className="font-medium">Actions</h4>
            <Badge variant="secondary" className="text-xs">
              {actionNodes.filter(n => !n.disabled).length}
            </Badge>
          </div>
          <div className="space-y-2">
            {actionNodes.map((node) => (
              <Card
                key={node.type}
                className={cn(
                  "cursor-pointer hover:bg-accent/50 transition-colors",
                  node.disabled && "opacity-50 cursor-not-allowed"
                )}
                draggable={!node.disabled}
                onDragStart={(e) => handleDragStart(e, node.type)}
                onClick={() => !node.disabled && handleAddNode(node.type)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 rounded-md bg-accent">
                        <node.icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-medium">{node.title}</h5>
                          {node.disabled && (
                            <Badge variant="outline" className="text-xs">
                              Soon
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {node.description}
                        </p>
                      </div>
                    </div>
                    {!node.disabled && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddNode(node.type)
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
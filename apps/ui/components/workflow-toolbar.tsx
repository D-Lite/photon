"use client"

import React from 'react'
import { Node, Edge } from '@xyflow/react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Save, 
  TestTube, 
  Rocket, 
  Settings, 
  Undo2, 
  Redo2,
  Download,
  Upload,
  MoreHorizontal
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface WorkflowToolbarProps {
  nodes: Node[]
  edges: Edge[]
  onSave: () => void
  onTest: () => void
  onDeploy: () => void
  className?: string
}

export function WorkflowToolbar({ 
  nodes, 
  edges, 
  onSave, 
  onTest, 
  onDeploy, 
  className 
}: WorkflowToolbarProps) {
  const isWorkflowValid = nodes.length > 0 && edges.length > 0
  
  return (
    <div className={`flex items-center justify-between p-4 border-b bg-background ${className}`}>
      <div className="flex items-center gap-4">
        {/* Workflow Stats */}
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {nodes.length} nodes
          </Badge>
          <Badge variant="outline" className="text-xs">
            {edges.length} connections
          </Badge>
        </div>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={onSave}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          
          <Button 
            size="sm" 
            variant="outline" 
            onClick={onTest}
            disabled={!isWorkflowValid}
          >
            <TestTube className="h-4 w-4 mr-2" />
            Test
          </Button>
          
          <Button 
            size="sm" 
            onClick={onDeploy}
            disabled={!isWorkflowValid}
            className="bg-primary hover:bg-primary/90"
          >
            <Rocket className="h-4 w-4 mr-2" />
            Deploy
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Status Indicator */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
            <span className="text-xs text-muted-foreground">Draft</span>
          </div>
        </div>
        
        <Separator orientation="vertical" className="h-6" />
        
        {/* Additional Actions */}
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" disabled>
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="ghost" disabled>
            <Redo2 className="h-4 w-4" />
          </Button>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="ghost">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Download className="h-4 w-4 mr-2" />
              Export Workflow
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Upload className="h-4 w-4 mr-2" />
              Import Workflow
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
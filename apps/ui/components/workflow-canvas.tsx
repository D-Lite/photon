"use client"

import React, { useCallback, useState } from 'react'
import {
  ReactFlow,
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { TransactionTriggerNode } from './nodes/transaction-trigger-node'
import { EmailActionNode } from './nodes/email-action-node'
import { NodePalette } from './node-palette'
import { PropertiesPanel } from './properties-panel'
import { WorkflowToolbar } from './workflow-toolbar'

const nodeTypes = {
  transactionTrigger: TransactionTriggerNode,
  emailAction: EmailActionNode,
}

const initialNodes: Node[] = []
const initialEdges: Edge[] = []

interface WorkflowCanvasProps {
  className?: string
}

export function WorkflowCanvas({ className }: WorkflowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null)
  }, [])

  const addNode = useCallback((type: string, position: { x: number; y: number }) => {
    const newNode: Node = {
      id: `${type}-${Date.now()}`,
      type,
      position,
      data: { label: `${type} node` },
    }
    setNodes((nds) => nds.concat(newNode))
  }, [setNodes])

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault()

    const type = event.dataTransfer.getData('application/reactflow')
    if (typeof type === 'undefined' || !type) return

    const position = {
      x: event.clientX - 250,
      y: event.clientY - 100,
    }

    addNode(type, position)
  }, [addNode])

  const selectedNode = selectedNodeId ? nodes.find(node => node.id === selectedNodeId) : null

  return (
    <div className={`flex h-full w-full ${className}`}>
      {/* Node Palette */}
      <NodePalette onAddNode={addNode} />
      
      {/* Main Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <WorkflowToolbar 
          nodes={nodes} 
          edges={edges}
          onSave={() => {
            console.log('Saving workflow...', { nodes, edges })
          }}
          onTest={() => {
            console.log('Testing workflow...', { nodes, edges })
          }}
          onDeploy={() => {
            console.log('Deploying workflow...', { nodes, edges })
          }}
        />
        
        {/* ReactFlow Canvas */}
        <div className="flex-1" onDrop={onDrop} onDragOver={onDragOver}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-background"
          >
            <Controls />
            <MiniMap />
            <Background 
              variant={BackgroundVariant.Dots} 
              gap={12} 
              size={1}
              className="opacity-50"
            />
          </ReactFlow>
        </div>
      </div>

      {/* Properties Panel */}
      {selectedNode && (
        <PropertiesPanel 
          node={selectedNode} 
          onClose={() => setSelectedNodeId(null)}
          onUpdateNode={(nodeId, updates) => {
            setNodes((nds) => 
              nds.map((node) => 
                node.id === nodeId ? { ...node, data: { ...node.data, ...updates } } : node
              )
            )
          }}
        />
      )}
    </div>
  )
}
"use client"

import React from 'react'
import { Handle, Position } from '@xyflow/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Coins, Zap, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TransactionTriggerData {
  address?: string
  network?: string
  transactionType?: 'incoming' | 'outgoing' | 'both'
  minAmount?: number
  tokenAddress?: string
  label?: string
  configured?: boolean
}

interface TransactionTriggerNodeProps {
  data?: TransactionTriggerData
  selected?: boolean
}

export function TransactionTriggerNode({ data, selected }: TransactionTriggerNodeProps) {
  const isConfigured = data?.configured || false
  const network = data?.network || 'ethereum'
  const transactionType = data?.transactionType || 'both'
  const address = data?.address

  return (
    <div className={`min-w-[280px] ${selected ? 'ring-2 ring-primary' : ''}`}>
      <Card className="shadow-lg border-2 border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-md bg-primary/10">
                <Coins className="h-4 w-4 text-primary" />
              </div>
              <div>
                <CardTitle className="text-sm flex items-center gap-2">
                  Transaction Monitor
                  <Badge variant="secondary" className="text-xs">
                    <Zap className="h-3 w-3 mr-1" />
                    Trigger
                  </Badge>
                </CardTitle>
                <CardDescription className="text-xs">
                  Monitor wallet transactions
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
                  <span className="text-xs text-muted-foreground">Network</span>
                  <Badge variant="outline" className="text-xs capitalize">
                    {network}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Type</span>
                  <Badge variant="outline" className="text-xs capitalize">
                    {transactionType}
                  </Badge>
                </div>
                {address && (
                  <div className="mt-2 p-2 bg-muted rounded text-xs">
                    <div className="text-muted-foreground mb-1">Address</div>
                    <div className="font-mono break-all">
                      {address.slice(0, 6)}...{address.slice(-4)}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600">Active</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <Settings className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground">
                Click to configure transaction monitoring
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-primary border-2 border-background"
        style={{ right: -6 }}
      />
    </div>
  )
}
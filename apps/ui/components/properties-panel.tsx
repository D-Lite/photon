"use client"

import React, { useState } from 'react'
import { Node } from '@xyflow/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { X, Settings, Coins, Mail, TestTube, Save } from 'lucide-react'

interface PropertiesPanelProps {
  node: Node
  onClose: () => void
  onUpdateNode: (nodeId: string, updates: Record<string, unknown>) => void
}

export function PropertiesPanel({ node, onClose, onUpdateNode }: PropertiesPanelProps) {
  const [formData, setFormData] = useState<Record<string, unknown>>(node.data || {})

  const handleSave = () => {
    onUpdateNode(node.id, { ...formData, configured: true })
    onClose()
  }

  const handleTest = () => {
    console.log('Testing node configuration:', formData)
    // Add test logic here
  }

  const updateFormData = (key: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const renderTransactionTriggerConfig = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="address">Wallet Address</Label>
        <Input
          id="address"
          placeholder="0x..."
          value={String(formData.address || '')}
          onChange={(e) => updateFormData('address', e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          The wallet address to monitor for transactions
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="network">Network</Label>
        <Select 
          value={String(formData.network || 'ethereum')}
          onValueChange={(value) => updateFormData('network', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select network" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ethereum">Ethereum</SelectItem>
            <SelectItem value="polygon">Polygon</SelectItem>
            <SelectItem value="bsc">BSC</SelectItem>
            <SelectItem value="arbitrum">Arbitrum</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="transactionType">Transaction Type</Label>
        <Select 
          value={String(formData.transactionType || 'both')}
          onValueChange={(value) => updateFormData('transactionType', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="incoming">Incoming Only</SelectItem>
            <SelectItem value="outgoing">Outgoing Only</SelectItem>
            <SelectItem value="both">Both</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="minAmount">Minimum Amount (ETH)</Label>
        <Input
          id="minAmount"
          type="number"
          placeholder="0.1"
          step="0.01"
          value={String(formData.minAmount || '')}
          onChange={(e) => updateFormData('minAmount', parseFloat(e.target.value))}
        />
        <p className="text-xs text-muted-foreground">
          Only trigger for transactions above this amount
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tokenAddress">Token Contract (Optional)</Label>
        <Input
          id="tokenAddress"
          placeholder="0x... (leave empty for ETH)"
          value={String(formData.tokenAddress || '')}
          onChange={(e) => updateFormData('tokenAddress', e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          Monitor specific ERC-20 token transactions
        </p>
      </div>
    </div>
  )

  const renderEmailActionConfig = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          <span className="text-sm">Gmail Connection</span>
        </div>
        <Badge variant={Boolean(formData.gmailConnected) ? "default" : "outline"}>
          {Boolean(formData.gmailConnected) ? 'Connected' : 'Not Connected'}
        </Badge>
      </div>

      <div className="space-y-2">
        <Label htmlFor="recipient">Recipient</Label>
        <Select 
          value={String(formData.recipient || 'self')}
          onValueChange={(value) => updateFormData('recipient', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select recipient" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="self">Send to myself</SelectItem>
            <SelectItem value="custom">Custom email</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {String(formData.recipient) === 'custom' && (
        <div className="space-y-2">
          <Label htmlFor="customEmail">Custom Email</Label>
          <Input
            id="customEmail"
            type="email"
            placeholder="recipient@example.com"
            value={String(formData.customEmail || '')}
            onChange={(e) => updateFormData('customEmail', e.target.value)}
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="subject">Email Subject</Label>
        <Input
          id="subject"
          placeholder="Transaction Alert: {{transaction.value}} ETH received"
          value={String(formData.subject || '')}
          onChange={(e) => updateFormData('subject', e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          Use variables like {`{{transaction.value}}`} and {`{{transaction.from}}`}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="template">Email Template</Label>
        <Textarea
          id="template"
          placeholder="Your wallet received {{transaction.value}} ETH from {{transaction.from}}"
          className="min-h-[100px]"
          value={String(formData.template || '')}
          onChange={(e) => updateFormData('template', e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          HTML supported. Available variables: transaction.*, wallet.*
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="attachReceipt"
          checked={Boolean(formData.attachReceipt) || false}
          onCheckedChange={(checked) => updateFormData('attachReceipt', checked)}
        />
        <Label htmlFor="attachReceipt" className="text-sm">
          Attach transaction receipt
        </Label>
      </div>
    </div>
  )

  const getNodeIcon = () => {
    switch (node.type) {
      case 'transactionTrigger':
        return <Coins className="h-4 w-4" />
      case 'emailAction':
        return <Mail className="h-4 w-4" />
      default:
        return <Settings className="h-4 w-4" />
    }
  }

  const getNodeTitle = () => {
    switch (node.type) {
      case 'transactionTrigger':
        return 'Transaction Monitor'
      case 'emailAction':
        return 'Email Action'
      default:
        return 'Node Configuration'
    }
  }

  return (
    <div className="w-96 h-full border-l bg-background overflow-y-auto">
      <Card className="h-full rounded-none border-0">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-md bg-primary/10">
                {getNodeIcon()}
              </div>
              <div>
                <CardTitle className="text-base">{getNodeTitle()}</CardTitle>
                <CardDescription className="text-sm">
                  Node ID: {node.id.slice(-8)}
                </CardDescription>
              </div>
            </div>
            <Button size="sm" variant="ghost" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {node.type === 'transactionTrigger' && renderTransactionTriggerConfig()}
          {node.type === 'emailAction' && renderEmailActionConfig()}
          
          <Separator />
          
          <div className="flex gap-2">
            <Button onClick={handleTest} variant="outline" className="flex-1">
              <TestTube className="h-4 w-4 mr-2" />
              Test
            </Button>
            <Button onClick={handleSave} className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
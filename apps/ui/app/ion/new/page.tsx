"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { WorkflowCanvas } from "@/components/workflow-canvas"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { useEffect, useRef, useState } from "react"

export default function NewIonPage() {
  const [workflowName, setWorkflowName] = useState("New Workflow")
  const [isEditingName, setIsEditingName] = useState(false)
  const nameInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (isEditingName && nameInputRef.current) {
      nameInputRef.current.focus()
      nameInputRef.current.select()
    }
  }, [isEditingName])

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center justify-between w-full gap-2 px-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="-ml-1" />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-4"
              />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href="/dashboard">
                      Dashboard
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {isEditingName ? (
                        <Input
                          ref={nameInputRef}
                          value={workflowName}
                          onChange={(e) => setWorkflowName(e.target.value)}
                          onBlur={() => setIsEditingName(false)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") setIsEditingName(false)
                            if (e.key === "Escape") setIsEditingName(false)
                          }}
                          className="h-7 w-[14rem] px-2 py-1 text-sm"
                        />
                      ) : (
                        <span
                          className="cursor-text"
                          onClick={() => setIsEditingName(true)}
                          title="Click to rename"
                        >
                          {workflowName || "Untitled"}
                        </span>
                      )}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <Button variant="outline" asChild>
              <Link href="/dashboard">
                Back to Dashboard
              </Link>
            </Button>
          </div>
        </header>
        <div className="flex flex-1 flex-col pt-0">
          <WorkflowCanvas className="h-full" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
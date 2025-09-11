"use client"

import * as React from "react"
import {
  Command,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import { API_BASE_URL } from "@/lib/config"
import { authClient } from "@/lib/auth-client"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  navMain: [
    {
      title: "Overview",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    }
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [user, setUser] = React.useState<{ name: string; email: string } | null>(
    null,
  )
  const [teams, setTeams] = React.useState([
    { name: "Photon", logo: Command, plan: "" },
  ])

  React.useEffect(() => {
    let aborted = false
    ;(async () => {
      try {
        const resp = await fetch(`${API_BASE_URL}/users/me`, {
          credentials: "include",
        })
        if (!resp.ok) return
        const { user } = await resp.json()
        if (aborted) return
        if (user) {
          setUser({ name: user.name ?? "User", email: user.email })
          setTeams([{ name: `${user.name ?? "User"}'s Team`, logo: Command, plan: "" }])
        }
      } catch {}
    })()
    return () => {
      aborted = true
    }
  }, [])

  async function onLogout() {
    try {
      await authClient.signOut()
      window.location.href = "/login"
    } catch {}
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <div className="flex w-full flex-col gap-2 p-2">
          {user ? (
            <NavUser user={{ name: user.name, email: user.email, avatar: "/avatars/shadcn.jpg" }} />
          ) : null}
          <button onClick={onLogout} className="text-xs text-muted-foreground">
            Logout
          </button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

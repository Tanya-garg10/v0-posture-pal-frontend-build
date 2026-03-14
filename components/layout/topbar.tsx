'use client'

import { useState } from 'react'
import { Bell, Search, Menu, LogOut } from 'lucide-react'
import { mockUser } from '@/lib/mock-data'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export default function Topbar() {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header className="h-16 bg-white border-b border-border/60 px-8 flex items-center justify-between gap-6">
      <div className="hidden lg:flex items-center flex-1 gap-4">
        <div className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 transition-all ${searchFocused ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-border'}`}>
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search posts, alerts..."
            className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground/50"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <button className="p-2.5 hover:bg-muted rounded-xl transition-all relative group">
          <Bell className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="w-px h-6 bg-border/40"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="p-0 h-auto hover:bg-muted rounded-xl">
              <img
                src={mockUser.avatar}
                alt={mockUser.name}
                className="w-10 h-10 rounded-full object-cover border border-border/40"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl">
            <DropdownMenuLabel className="flex flex-col py-3">
              <span className="text-sm font-semibold text-foreground">{mockUser.name}</span>
              <span className="text-xs text-muted-foreground mt-0.5">{mockUser.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">Profile Settings</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">Preferences</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center gap-2 text-destructive cursor-pointer py-2">
              <LogOut className="w-4 h-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

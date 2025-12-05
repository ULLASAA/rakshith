"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Home,
  BookOpen,
  Users,
  Building,
  Settings,
  LogOut,
  SlidersHorizontal,
} from "lucide-react";
import { LogoIcon } from "./icons";
import { useSidebar } from "@/components/ui/sidebar";

export default function AppSidebar() {
  const { state } = useSidebar();
  
  return (
    <Sidebar>
      <SidebarHeader className="h-14">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0">
            <LogoIcon className="size-5 text-primary" />
          </Button>
          <span className="text-lg font-semibold text-foreground">
            NEP TimetableAI
          </span>
        </div>
      </SidebarHeader>

      <SidebarMenu className="flex-1 overflow-y-auto p-2">
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Dashboard" isActive>
            <Home />
            <span>Dashboard</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Courses">
            <BookOpen />
            <span>Courses</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Faculty">
            <Users />
            <span>Faculty</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Rooms">
            <Building />
            <span>Rooms</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Constraints">
            <SlidersHorizontal />
            <span>Constraints</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      <SidebarFooter className="flex-col gap-2 p-2">
        <Separator />
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Settings">
            <Settings />
            <span>Settings</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <div className="flex items-center gap-2 rounded-md p-2 hover:bg-sidebar-accent">
           <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" data-ai-hint="person face" alt="Admin" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div className={`flex flex-col truncate ${state === 'collapsed' ? 'hidden' : ''}`}>
                <span className="text-sm font-semibold text-sidebar-foreground">Admin</span>
                <span className="text-xs text-muted-foreground">admin@university.edu</span>
            </div>
            <Button variant="ghost" size="icon" className={`ml-auto ${state === 'collapsed' ? 'hidden' : ''}`}>
                <LogOut className="size-4"/>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

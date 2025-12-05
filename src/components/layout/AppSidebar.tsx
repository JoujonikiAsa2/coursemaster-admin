"use client"

import {
    LayoutDashboard,
    BookOpen,
    FileText,
    Users,
    PenTool,
    CreditCard,
    GraduationCap,
    LogOut,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useAuth } from "@/context/AuthContext"
import Link from "next/link"
import { usePathname } from "next/navigation"

// Menu items.
const items = [
    {
        title: "Dashboard",
        url: "/",
        icon: LayoutDashboard,
    },
    {
        title: "Courses",
        url: "/courses",
        icon: BookOpen,
    },
    {
        title: "Assignments",
        url: "/assignments",
        icon: FileText,
    },
    {
        title: "Users",
        url: "/users",
        icon: Users,
    },
    {
        title: "Quizzes",
        url: "/quizzes",
        icon: PenTool,
    },
    {
        title: "Payments",
        url: "/payments",
        icon: CreditCard,
    },
    {
        title: "Enrollments",
        url: "/enrollments",
        icon: GraduationCap,
    },
]

export function AppSidebar() {
    const { logout, user } = useAuth()
    const pathname = usePathname()

    return (
        <Sidebar>
            <SidebarHeader className="p-4 border-b">
                <h2 className="text-xl font-bold tracking-tight">CourseMaster</h2>
                <p className="text-xs text-muted-foreground">Admin Panel</p>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild isActive={pathname === item.url || pathname.startsWith(item.url + "/")}>
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-4 border-t">
                <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{user?.name || "Admin"}</p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email || "admin@example.com"}</p>
                    </div>
                </div>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={logout} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            <LogOut />
                            <span>Sign out</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}

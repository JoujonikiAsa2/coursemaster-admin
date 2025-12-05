"use client"

import { AppSidebar } from "@/components/layout/AppSidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2 } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.push("/login")
        }
    }, [loading, isAuthenticated, router])

    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    if (!isAuthenticated) {
        return null // Will redirect
    }

    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="w-full">
                <div className="p-2 border-b flex items-center md:hidden">
                    <SidebarTrigger />
                    <span className="ml-2 font-bold">CourseMaster</span>
                </div>
                <div className="p-6">
                    <SidebarTrigger className="hidden md:flex mb-4" />
                    {children}
                </div>
            </main>
        </SidebarProvider>
    )
}

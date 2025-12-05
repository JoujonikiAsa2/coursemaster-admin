"use client"

import { AssignmentForm } from "@/components/assignments/AssignmentForm"
import api from "@/lib/api"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AddAssignmentPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const onSubmit = async (data: any) => {
        setLoading(true)
        try {
            await api.post("/assignments", data)
            router.push("/assignments")
        } catch (error) {
            console.error("Failed to create assignment", error)
            alert("Failed to create assignment")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Create Assignment</CardTitle>
                </CardHeader>
                <CardContent>
                    <AssignmentForm onSubmit={onSubmit} isLoading={loading} />
                </CardContent>
            </Card>
        </div>
    )
}

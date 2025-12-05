"use client"

import { CourseForm } from "@/components/courses/CourseForm"
import api from "@/lib/api"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AddCoursePage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const onSubmit = async (data: any) => {
        setLoading(true)
        try {
            await api.post("/courses", data)
            router.push("/courses")
        } catch (error) {
            console.error("Failed to create course", error)
            alert("Failed to create course")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Course</CardTitle>
                </CardHeader>
                <CardContent>
                    <CourseForm onSubmit={onSubmit} isLoading={loading} />
                </CardContent>
            </Card>
        </div>
    )
}

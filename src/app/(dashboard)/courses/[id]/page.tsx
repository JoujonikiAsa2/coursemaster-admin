"use client"

import { CourseForm } from "@/components/courses/CourseForm"
import api from "@/lib/api"
import { useRouter, useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function EditCoursePage() {
    const router = useRouter()
    const params = useParams()
    const id = params.id as string
    const [loading, setLoading] = useState(false)
    const [initialData, setInitialData] = useState<any>(null)
    const [fetching, setFetching] = useState(true)

    useEffect(() => {
        if (id) {
            fetchCourse()
        }
    }, [id])

    const fetchCourse = async () => {
        try {
            const res = await api.get(`/courses/${id}`)
            // Check structure: res.data.course or res.data
            setInitialData(res.data.course || res.data)
        } catch (error) {
            console.error("Failed to fetch course", error)
            alert("Failed to fetch course data")
            router.push("/courses")
        } finally {
            setFetching(false)
        }
    }

    const onSubmit = async (data: any) => {
        setLoading(true)
        try {
            await api.put(`/courses/${id}`, data)
            router.push("/courses")
        } catch (error) {
            console.error("Failed to update course", error)
            alert("Failed to update course")
        } finally {
            setLoading(false)
        }
    }

    if (fetching) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Edit Course</CardTitle>
                </CardHeader>
                <CardContent>
                    <CourseForm initialData={initialData} onSubmit={onSubmit} isLoading={loading} />
                </CardContent>
            </Card>
        </div>
    )
}

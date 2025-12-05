"use client"

import { useEffect, useState } from "react"
import api from "@/lib/api"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Loader2 } from "lucide-react"

export default function EnrollmentsPage() {
    const [enrollments, setEnrollments] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchEnrollments()
    }, [])

    const fetchEnrollments = async () => {
        try {
            const res = await api.get("/enrollments")
            setEnrollments(res.data.data || res.data.data|| [])
        } catch (error) {
            console.error("Failed to fetch enrollments", error)
            // Fallback for API route variance
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Student Enrollments</h1>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Course</TableHead>
                            <TableHead>Enrolled At</TableHead>
                            <TableHead>Progress</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {enrollments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                                    No enrollments found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            enrollments.map((enrollment) => (
                                <TableRow key={enrollment._id}>
                                    <TableCell>{enrollment.student?.name || enrollment.studentId}</TableCell>
                                    <TableCell>{enrollment.course?.title || enrollment.courseId}</TableCell>
                                    <TableCell>{new Date(enrollment.enrolledAt || enrollment.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell>{enrollment.progress || 0}%</TableCell>
                                </TableRow>
                            )))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

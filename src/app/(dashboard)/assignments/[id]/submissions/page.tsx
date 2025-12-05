"use client"

import { useEffect, useState } from "react"
import api from "@/lib/api"
import { useParams } from "next/navigation"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Loader2 } from "lucide-react"

export default function SubmissionsPage() {
    const params = useParams()
    const id = params.id as string
    const [submissions, setSubmissions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (id) {
            fetchSubmissions()
        }
    }, [id])

    const fetchSubmissions = async () => {
        try {
            const res = await api.get(`/assignments/${id}/submissions`)
            setSubmissions(res.data.submissions || res.data || [])
        } catch (error) {
            console.error("Failed to fetch submissions", error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Submissions</h1>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Content/Link</TableHead>
                            <TableHead>Grade</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {submissions.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                                    No submissions yet.
                                </TableCell>
                            </TableRow>
                        ) : (
                            submissions.map((sub) => (
                                <TableRow key={sub._id}>
                                    <TableCell>{sub.student?.name || sub.studentId}</TableCell>
                                    <TableCell>{new Date(sub.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <a href={sub.content} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                                            View Work
                                        </a>
                                    </TableCell>
                                    <TableCell>
                                        {sub.grade || "Not Graded"}
                                    </TableCell>
                                </TableRow>
                            )))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

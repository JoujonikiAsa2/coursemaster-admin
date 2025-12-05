"use client"

import { QuizForm } from "@/components/quizzes/QuizForm"
import api from "@/lib/api"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AddQuizPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const onSubmit = async (data: any) => {
        setLoading(true)
        try {
            await api.post("/quizzes", data)
            router.push("/quizzes")
        } catch (error) {
            console.error("Failed to create quiz", error)
            alert("Failed to create quiz")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Create Quiz</CardTitle>
                </CardHeader>
                <CardContent>
                    <QuizForm onSubmit={onSubmit} isLoading={loading} />
                </CardContent>
            </Card>
        </div>
    )
}

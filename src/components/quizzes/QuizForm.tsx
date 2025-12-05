"use client"

import { useState, useEffect } from "react"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, X } from "lucide-react"
import api from "@/lib/api"

const questionSchema = z.object({
    title: z.string().min(1, "Question is required"),
    options: z.array(z.string().min(1, "Option is required")).min(2, "At least 2 options"),
    correctOption: z.coerce.number().min(0).max(3),
})

const quizSchema = z.object({
    title: z.string().min(2, "Title is required"),
    courseId: z.string().min(1, "Course is required"),
    questions: z.array(questionSchema).min(1, "At least 1 question is required"),
})

type QuizFormValues = z.infer<typeof quizSchema>

interface QuizFormProps {
    onSubmit: (data: QuizFormValues) => void
    isLoading: boolean
}

export function QuizForm({ onSubmit, isLoading }: QuizFormProps) {
    const [courses, setCourses] = useState<any[]>([])

    useEffect(() => {
        api.get("/courses").then((res) => {
            setCourses(res.data.data || res.data.data || [])
        }).catch(console.error)
    }, [])

    const form = useForm<QuizFormValues>({
        resolver: zodResolver(quizSchema) as any,
        defaultValues: {
            title: "",
            courseId: "",
            questions: [
                { title: "", options: ["", "", "", ""], correctOption: 0 }
            ],
        },
    })

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "questions",
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Quiz Title</FormLabel>
                            <FormControl>
                                <Input placeholder="Midterm Quiz" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="courseId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Course</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a course" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {courses.map((course) => (
                                        <SelectItem key={course._id} value={course._id}>
                                            {course.title}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium">Questions</h3>
                        <Button type="button" variant="outline" size="sm" onClick={() => append({ title: "", options: ["", "", "", ""], correctOption: 0 })}>
                            <Plus className="mr-2 h-4 w-4" /> Add Question
                        </Button>
                    </div>
                    {fields.map((field, index) => (
                        <Card key={field.id} className="relative">
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-2 top-2 text-destructive"
                                onClick={() => remove(index)}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                            <CardContent className="pt-6 space-y-4">
                                <FormField
                                    control={form.control}
                                    name={`questions.${index}.title`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Question {index + 1}</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Question text" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    {[0, 1, 2, 3].map((optIndex) => (
                                        <FormField
                                            key={optIndex}
                                            control={form.control}
                                            name={`questions.${index}.options.${optIndex}`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs text-muted-foreground">Option {optIndex + 1}</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder={`Option ${optIndex + 1}`} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    ))}
                                </div>
                                <FormField
                                    control={form.control}
                                    name={`questions.${index}.correctOption`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Correct Option Index (0-3)</FormLabel>
                                            <Select onValueChange={(val) => field.onChange(parseInt(val))} defaultValue={field.value.toString()}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select correct option" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="0">Option 1</SelectItem>
                                                    <SelectItem value="1">Option 2</SelectItem>
                                                    <SelectItem value="2">Option 3</SelectItem>
                                                    <SelectItem value="3">Option 4</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Saving..." : "Save Quiz"}
                </Button>
            </form>
        </Form>
    )
}

'use server'

import { prisma } from '@/lib/prisma'
import { analyzeJobDescription } from '@/lib/openai'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

const jobSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  jobUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  jobDescription: z.string().min(50, "Job description must be at least 50 characters for AI analysis"),
  resumeText: z.string().min(50, "Resume text must be at least 50 characters for AI analysis"),
})

export async function createJobApplication(formData: FormData) {
  try {
    const rawData = {
      companyName: formData.get('companyName'),
      jobTitle: formData.get('jobTitle'),
      jobUrl: formData.get('jobUrl'),
      jobDescription: formData.get('jobDescription'),
      resumeText: formData.get('resumeText'),
    }

    const validatedData = jobSchema.parse(rawData)

    // 1. Analyze with AI
    const aiAnalysis = await analyzeJobDescription(
      validatedData.jobDescription,
      validatedData.resumeText
    )

    // 2. Save to Database
    await prisma.jobApplication.create({
      data: {
        companyName: validatedData.companyName,
        jobTitle: validatedData.jobTitle,
        jobUrl: validatedData.jobUrl || null,
        matchScore: aiAnalysis.matchScore,
        aiNotes: aiAnalysis.aiNotes,
      },
    })

    revalidatePath('/')
    return { success: true }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message }
    }
    console.error("Failed to create job application:", error)
    return { success: false, error: "An unexpected error occurred." }
  }
}
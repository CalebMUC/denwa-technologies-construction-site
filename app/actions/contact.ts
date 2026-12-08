"use server"

import { z } from "zod"
import { sendContactEmail, submitTestimonial, type ContactFormData, type TestimonialData } from "@/lib/email"

const phoneSchema = z.string().transform((phone) => phone.replace(/[\s()-]/g, "")).pipe(
  z.string().regex(/^(?:07\d{8}|\+2547\d{8})$/, "Enter a valid Kenyan mobile number"),
)

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  phone: phoneSchema,
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address")]),
  message: z.string().trim().max(5000, "Message is too long"),
  website: z.string().optional(),
})

export async function submitContactForm(formData: FormData) {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email") ?? "",
    message: formData.get("message") ?? "",
    website: formData.get("website") ?? "",
  })

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Please check your details." }
  }
  if (parsed.data.website) {
    return { success: true, ignored: true, message: "Thank you. Your message has been sent." }
  }

  const data: ContactFormData = parsed.data
  return sendContactEmail(data)
}

export async function submitClientTestimonial(formData: FormData) {
  const data: TestimonialData = {
    clientName: String(formData.get("clientName") ?? ""),
    projectType: String(formData.get("projectType") ?? ""),
    location: String(formData.get("location") ?? ""),
    rating: Number.parseInt(String(formData.get("rating") ?? ""), 10),
    testimonial: String(formData.get("testimonial") ?? ""),
    projectCompletionDate: String(formData.get("projectCompletionDate") ?? ""),
    clientEmail: String(formData.get("clientEmail") ?? ""),
    clientPhone: String(formData.get("clientPhone") ?? ""),
  }
  if (!data.clientName || !data.testimonial || !data.rating || !data.clientEmail) {
    return { success: false, message: "Please fill in all required fields" }
  }
  return submitTestimonial(data)
}

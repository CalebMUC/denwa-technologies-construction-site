"use server"

import { createClient } from "@supabase/supabase-js"
import { z } from "zod"
import { sendQuoteEmails } from "@/lib/email"

const phoneSchema = z.string().transform((phone) => phone.replace(/[\s()-]/g, "")).pipe(
  z.string().regex(/^(?:07\d{8}|\+2547\d{8})$/, "Enter a valid Kenyan mobile number"),
)

const quoteSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  phone: phoneSchema,
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address")]),
  project_type: z.string().trim().min(1, "Choose a project type").max(120),
  project_location: z.string().trim().min(1, "Enter the project location").max(200),
  budget: z.string().max(100),
  timeline: z.string().max(100),
  property_size: z.string().trim().max(120),
  description: z.string().trim().min(1, "Describe your project").max(5000),
  services_needed: z.array(z.string().max(120)).max(20),
  additional_info: z.string().trim().max(3000),
})

export async function submitQuote(formData: FormData) {
  const parsed = quoteSchema.safeParse({
    name: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email") ?? "",
    project_type: formData.get("projectType"),
    project_location: formData.get("location"),
    budget: formData.get("budget") ?? "",
    timeline: formData.get("timeline") ?? "",
    property_size: formData.get("propertySize") ?? "",
    description: formData.get("description"),
    services_needed: formData.getAll("services").map(String),
    additional_info: formData.get("additionalInfo") ?? "",
  })

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Please check your details." }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseKey) {
    console.error("Quote submission failed: Supabase environment variables are not configured")
    return { success: false, message: "We could not submit your request. Please try again later." }
  }

  const quote = {
    ...parsed.data,
    email: parsed.data.email || undefined,
  }
  const supabase = createClient(supabaseUrl, supabaseKey)
  const { error } = await supabase.from("quotes").insert(quote)
  if (error) {
    console.error("Quote database insert failed:", error.message)
    return { success: false, message: "We could not submit your request. Please try again later." }
  }

  const emails = await sendQuoteEmails(quote)
  if (!emails.success) {
    return { success: false, message: "Your request was saved, but we could not send its notifications. Please contact us directly." }
  }
  return { success: true, message: "Your quote request has been submitted." }
}

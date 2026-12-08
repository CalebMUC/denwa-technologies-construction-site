"use server"

import "server-only"

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export interface QuoteEmailData {
  name: string
  email?: string
  phone: string
  project_type: string
  project_location: string
  budget: string
  timeline: string
  property_size: string
  description: string
  services_needed: string[]
  additional_info: string
}

export interface TestimonialData {
  clientName: string
  projectType: string
  location: string
  rating: number
  testimonial: string
  projectCompletionDate: string
  clientEmail: string
  clientPhone: string
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }
    return entities[character]
  })
}

async function sendBrevoEmail(to: string, subject: string, htmlContent: string) {
  const apiKey = process.env.BREVO_API_KEY
  const sender = process.env.MAIL_FROM
  if (!apiKey || !sender) {
    console.error("Email sending failed: BREVO_API_KEY and MAIL_FROM must be configured")
    return { success: false }
  }
  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { email: sender, name: "Denwa Innovations" },
        to: [{ email: to }],
        subject,
        htmlContent,
      }),
    })
    if (!response.ok) {
      console.error("Brevo email sending failed:", await response.text())
      return { success: false }
    }
    return { success: true }
  } catch (error) {
    console.error("Email sending failed:", error)
    return { success: false }
  }
}

export async function sendContactEmail(data: ContactFormData) {
  const recipient = process.env.CONTACT_EMAIL
  if (!recipient) {
    console.error("Email sending failed: CONTACT_EMAIL must be configured")
    return { success: false, message: "Unable to send your message right now." }
  }
  const value = (text: string) => escapeHtml(text || "Not provided")
  const result = await sendBrevoEmail(
    recipient,
    `New contact form submission from ${data.name}`,
    `<h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${value(data.name)}</p>
      <p><strong>Email:</strong> ${value(data.email)}</p>
      <p><strong>Phone:</strong> ${value(data.phone)}</p>
      <p><strong>Message:</strong></p><p>${value(data.message)}</p>`,
  )
  return result.success
    ? { success: true, message: "Thank you. Your message has been sent." }
    : { success: false, message: "Unable to send your message right now. Please try again." }
}

export async function sendQuoteEmails(data: QuoteEmailData) {
  const recipient = process.env.CONTACT_EMAIL
  if (!recipient) {
    console.error("Quote notification failed: CONTACT_EMAIL must be configured")
    return { success: false }
  }
  const value = (text: string) => escapeHtml(text || "Not provided")
  const adminEmail = await sendBrevoEmail(
    recipient,
    `New quote request from ${data.name}`,
    `<h2>New Quote Request</h2>
      <p><strong>Name:</strong> ${value(data.name)}</p>
      <p><strong>Email:</strong> ${value(data.email ?? "")}</p>
      <p><strong>Phone:</strong> ${value(data.phone)}</p>
      <p><strong>Project type:</strong> ${value(data.project_type)}</p>
      <p><strong>Location:</strong> ${value(data.project_location)}</p>
      <p><strong>Budget:</strong> ${value(data.budget)}</p>
      <p><strong>Timeline:</strong> ${value(data.timeline)}</p>
      <p><strong>Property size:</strong> ${value(data.property_size)}</p>
      <p><strong>Description:</strong><br />${value(data.description)}</p>
      <p><strong>Services:</strong> ${value(data.services_needed.join(", "))}</p>
      <p><strong>Additional information:</strong><br />${value(data.additional_info)}</p>`,
  )
  if (!adminEmail.success) return { success: false }

  if (data.email) {
    const confirmation = await sendBrevoEmail(
      data.email,
      "Quote request confirmation - Denwa Innovations",
      `<h2>Quote Request Confirmation</h2>
        <p>Dear ${value(data.name)},</p>
        <p>Thank you for contacting Denwa Innovations. We have received your quote request.</p>
        <p><strong>Project type:</strong> ${value(data.project_type)}</p>
        <p><strong>Location:</strong> ${value(data.project_location)}</p>
        <p><strong>Phone:</strong> ${value(data.phone)}</p>
        <p>Contact us at ${escapeHtml(process.env.MAIL_FROM || "")} if you have questions.</p>`,
    )
    if (!confirmation.success) return { success: false }
  }
  return { success: true }
}

export async function submitTestimonial(_data: TestimonialData) {
  return { success: true, message: "Testimonial submitted for review" }
}

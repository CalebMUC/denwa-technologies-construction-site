"use client"

import type React from "react"
import { useState } from "react"
import { submitQuote } from "@/app/actions/quote"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Calculator } from "lucide-react"
import { trackGenerateLead } from "@/lib/track"

interface GetQuoteModalProps {
  children: React.ReactNode
}

export function GetQuoteModal({ children }: GetQuoteModalProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    const form = event.currentTarget
    try {
      const result = await submitQuote(new FormData(form))
      toast({
        title: result.success ? "Quote request submitted" : "Submission failed",
        description: result.message,
        variant: result.success ? "default" : "destructive",
      })
      if (result.success) {
        trackGenerateLead("quote")
        form.reset()
        setOpen(false)
      }
    } catch (error) {
      console.error("Quote submission failed:", error)
      toast({
        title: "Submission failed",
        description: "We could not submit your request. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Calculator className="h-6 w-6 text-primary" />
            Get Your Construction Quote
          </DialogTitle>
          <DialogDescription>Tell us about your project and we will get back to you.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input id="fullName" name="fullName" autoComplete="name" required maxLength={120} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-phone">Phone Number *</Label>
              <Input id="quote-phone" name="phone" type="tel" placeholder="07XX XXX XXX or +2547XX XXX XXX" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-email">Email Address (optional)</Label>
              <Input id="quote-email" name="email" type="email" autoComplete="email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Project Location *</Label>
              <Input id="location" name="location" required maxLength={200} />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Project Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="projectType">Project Type *</Label>
                <select id="projectType" name="projectType" required defaultValue="" className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm">
                  <option value="" disabled>Select project type</option>
                  <option value="residential-new">New Residential Building</option>
                  <option value="residential-renovation">Home Renovation</option>
                  <option value="commercial-new">New Commercial Building</option>
                  <option value="commercial-renovation">Commercial Renovation</option>
                  <option value="infrastructure">Infrastructure Project</option>
                  <option value="industrial">Industrial Construction</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Estimated Budget (KES)</Label>
                <select id="budget" name="budget" defaultValue="" className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm">
                  <option value="">Select budget range</option>
                  <option value="under-1m">Under 1M</option>
                  <option value="1m-5m">1M - 5M</option>
                  <option value="5m-10m">5M - 10M</option>
                  <option value="10m-50m">10M - 50M</option>
                  <option value="over-50m">Over 50M</option>
                  <option value="discuss">Prefer to discuss</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeline">Expected Timeline</Label>
                <select id="timeline" name="timeline" defaultValue="" className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm">
                  <option value="">Select timeline</option>
                  <option value="asap">ASAP</option>
                  <option value="1-3months">1-3 months</option>
                  <option value="3-6months">3-6 months</option>
                  <option value="6-12months">6-12 months</option>
                  <option value="over-1year">Over 1 year</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="propertySize">Property/Plot Size</Label>
                <Input id="propertySize" name="propertySize" maxLength={120} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Project Description *</Label>
              <Textarea id="description" name="description" required maxLength={5000} className="min-h-[120px]" />
            </div>
          </div>

          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold">Services Needed</legend>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Architectural Design",
                "Structural Engineering",
                "Construction",
                "Project Management",
                "Interior Design",
                "Electrical Work",
                "Plumbing",
                "Landscaping",
                "Permits & Approvals",
              ].map((service) => (
                <div key={service} className="flex items-center space-x-2">
                  <input id={`service-${service}`} name="services" type="checkbox" value={service} className="size-4 accent-primary" />
                  <Label htmlFor={`service-${service}`} className="text-sm">{service}</Label>
                </div>
              ))}
            </div>
          </fieldset>

          <div className="space-y-2">
            <Label htmlFor="additionalInfo">Additional Information</Label>
            <Textarea id="additionalInfo" name="additionalInfo" maxLength={3000} className="min-h-[80px]" />
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-border">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Quote Request"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

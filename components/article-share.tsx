"use client"

import { useState } from "react"
import { Check, Link as LinkIcon, Share2 } from "lucide-react"

export function ArticleShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const canUseNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function"

  async function shareArticle() {
    const url = window.location.href
    if (navigator.share) {
      await navigator.share({ title, url })
      return
    }
    await navigator.clipboard.writeText(url)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={shareArticle}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#11194d] transition hover:border-orange-300 hover:text-orange-700"
    >
      {copied ? <Check className="h-4 w-4" /> : canUseNativeShare ? <Share2 className="h-4 w-4" /> : <LinkIcon className="h-4 w-4" />}
      {copied ? "Link copied" : "Share article"}
    </button>
  )
}

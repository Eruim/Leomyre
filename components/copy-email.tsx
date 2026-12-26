'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

type Status = 'idle' | 'copied' | 'error'

type CopyEmailLabels = {
  idle: string
  copied: string
  error: string
}

async function writeToClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // On tente la méthode historique ci-dessous (permissions, aperçu non sécurisé).
    }
  }

  try {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(field)
    return copied
  } catch {
    return false
  }
}

export function CopyEmailButton({ email, labels }: { email: string; labels: CopyEmailLabels }) {
  const [status, setStatus] = useState<Status>('idle')
  const timeout = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timeout.current), [])

  async function handleCopy() {
    const copied = await writeToClipboard(email)
    setStatus(copied ? 'copied' : 'error')
    window.clearTimeout(timeout.current)
    timeout.current = window.setTimeout(() => setStatus('idle'), 3200)
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-full border border-background/25 px-4 py-2 text-sm font-medium transition-colors hover:border-signal hover:text-signal"
      >
        {status === 'copied' ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        {status === 'copied' ? labels.copied : labels.idle}
      </button>
      <span role="status" aria-live="polite" className="text-sm text-signal">
        {status === 'error' ? labels.error : ''}
      </span>
    </div>
  )
}

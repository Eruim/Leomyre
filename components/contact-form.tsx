'use client'

import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

export type ContactFormLabels = {
  title: string
  hint: string
  name: string
  email: string
  message: string
  namePlaceholder: string
  emailPlaceholder: string
  messagePlaceholder: string
  submit: string
  status: string
  note: string
  subjectPrefix: string
}

const fieldClass =
  'mt-1.5 block w-full rounded-xl border border-background/20 bg-background/[0.05] px-3.5 py-2.5 text-base text-background placeholder:text-background/50 transition-colors focus:border-signal'

export function ContactForm({ email: recipient, labels }: { email: string; labels: ContactFormLabels }) {
  const [preparing, setPreparing] = useState(false)
  const timeout = useRef<number | undefined>(undefined)
  const hintId = useId()
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()

  useEffect(() => () => window.clearTimeout(timeout.current), [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const sender = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !sender || !message) return

    const subject = `${labels.subjectPrefix} ${name}`
    const body = `${message}\r\n\r\n— ${name}\r\n${sender}`
    setPreparing(true)
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.clearTimeout(timeout.current)
    timeout.current = window.setTimeout(() => setPreparing(false), 4000)
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={hintId}
      className="rounded-3xl border border-signal/40 bg-signal/[0.07] p-5 sm:p-6"
    >
      <h3 id={hintId} className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        {labels.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-background/70">{labels.hint}</p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={nameId}
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-background/60"
          >
            {labels.name}
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            placeholder={labels.namePlaceholder}
            className={fieldClass}
          />
        </div>
        <div>
          <label
            htmlFor={emailId}
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-background/60"
          >
            {labels.email}
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            inputMode="email"
            placeholder={labels.emailPlaceholder}
            className={fieldClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor={messageId}
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-background/60"
          >
            {labels.message}
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={4}
            maxLength={3000}
            placeholder={labels.messagePlaceholder}
            className={`${fieldClass} min-h-32 resize-y`}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background"
        >
          <Send className="size-4" aria-hidden="true" />
          {labels.submit}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-signal">
          {preparing ? labels.status : ''}
        </p>
      </div>

      <p className="mt-5 border-t border-background/15 pt-4 text-xs leading-relaxed text-background/60">
        {labels.note}
      </p>
    </form>
  )
}

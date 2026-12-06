import { useState } from 'react'
import emailjs from '@emailjs/browser'
import Button from '../../components/ui/Button'
import { StickyNote, Tape } from '../../components/ui/Paper'
import { EMAILJS } from '../../data/site'

const FIELDS = [
  { name: 'name', label: 'My name is', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'You can reach me at', type: 'email', autoComplete: 'email' },
  { name: 'message', label: "I'd love to talk about", multiline: true },
]

const inputClass =
  'block w-full rounded-none border-0 border-b-2 border-ink bg-transparent px-0.5 font-serif text-xl leading-[38px] text-ink outline-none transition-colors focus:border-note'

/** A letter on inverted notebook paper; sent through EmailJS. */
export default function LetterForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    const { name, email, message } = values
    if (!name.trim() || !email.trim() || !message.trim()) return setStatus('fill in all three lines ✎')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus('that email looks off ✎')

    setSending(true)
    setStatus('sending…')
    try {
      // Same template variables the old form sent: name, email, subject, message
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { name, email, subject: `Hello from ${name}`, message },
        { publicKey: EMAILJS.publicKey },
      )
      setValues({ name: '', email: '', message: '' })
      setStatus('sent! talk soon ✓')
    } catch (error) {
      console.error('EmailJS failed', error)
      setStatus("couldn't send, try again ✎")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="inverse relative rotate-1 rounded-sketch border-3 border-paper bg-paper bg-ruled px-6 pb-9 pt-10 shadow-sketch-lg [--rule:40px] sm:px-8.5">
      <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[10px] border-2 border-dashed border-line" />
      <Tape className="-top-3.5 left-10 h-7 w-24 -rotate-5" />
      <span
        aria-hidden="true"
        className="absolute right-5 top-4.5 grid h-19 w-16 rotate-4 place-items-center rounded border-[2.5px] border-dashed border-muted font-hand text-hand font-semibold text-stamp"
      >
        hi!
      </span>

      <p className="mr-20 font-hand text-[1.75rem] font-semibold leading-10 sm:mr-24 sm:text-[2.125rem]">Dear Youssef,</p>

      <form onSubmit={handleSubmit} noValidate className="mt-2 space-y-6">
        {FIELDS.map((field) => (
          <div key={field.name}>
            <label htmlFor={`contact-${field.name}`} className="block font-mono text-label uppercase leading-10 tracking-[0.18em] text-muted">
              {field.label}
            </label>
            {field.multiline ? (
              <textarea
                id={`contact-${field.name}`}
                name={field.name}
                rows={3}
                value={values[field.name]}
                onChange={update}
                className={`${inputClass} h-30 resize-none leading-10`}
              />
            ) : (
              <input
                id={`contact-${field.name}`}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                value={values[field.name]}
                onChange={update}
                className={inputClass}
              />
            )}
          </div>
        ))}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          <Button type="submit" disabled={sending} className="disabled:cursor-wait disabled:opacity-60">
            {sending ? 'Sending…' : 'Send it ✉'}
          </Button>
          <span role="status" aria-live="polite" className="font-hand text-hand font-semibold text-stamp">
            {status}
          </span>
        </div>
      </form>

      <StickyNote className="-bottom-8.5 -right-3 -rotate-5 text-2xl sm:-right-4.5">
        talk soon,
        <br />— you
      </StickyNote>
    </div>
  )
}

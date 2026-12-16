import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { inquiryTypes, site } from '../data/content'

type Status = 'idle' | 'sending' | 'ok' | 'error'
export function ContactForm() {
  const [v, setV] = useState({ name: '', email: '', type: inquiryTypes[0], message: '', _gotcha: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const connected = !!site.formEndpoint
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value })
  const validate = () => {
    const e: Record<string, string> = {}
    if (!v.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
    if (v.message.trim().length < 10) e.message = 'Please write at least a short message (10+ characters).'
    setErr(e); return !Object.keys(e).length
  }
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!connected || !validate() || v._gotcha) return
    setStatus('sending')
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: v.name, email: v.email, inquiry: v.type, message: v.message }) })
      if (!r.ok) throw new Error(String(r.status))
      setStatus('ok'); setV({ name: '', email: '', type: inquiryTypes[0], message: '', _gotcha: '' })
    } catch { setStatus('error') }
  }
  if (status === 'ok') return <p className="ok" role="status">Thank you — your message was sent.</p>
  return (
    <form onSubmit={submit} noValidate className="form" aria-describedby="fnote">
      {!connected && <p id="fnote" className="warn" role="note">[Form not connected yet — set <code>formEndpoint</code> in content.ts. Until then it cannot send, so use Instagram.]</p>}
      <label>Name<input value={v.name} onChange={set('name')} autoComplete="name" required aria-invalid={!!err.name} />{err.name && <em role="alert">{err.name}</em>}</label>
      <label>Email address<input type="email" value={v.email} onChange={set('email')} autoComplete="email" required aria-invalid={!!err.email} />{err.email && <em role="alert">{err.email}</em>}</label>
      <label>Inquiry type<select value={v.type} onChange={set('type')}>{inquiryTypes.map(t => <option key={t}>{t}</option>)}</select></label>
      <label>Message<textarea rows={6} value={v.message} onChange={set('message')} placeholder="[Describe your idea, references, deadline and budget]" required aria-invalid={!!err.message} />{err.message && <em role="alert">{err.message}</em>}</label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="_gotcha" value={v._gotcha} onChange={set('_gotcha')} />
      {status === 'error' && <p className="bad" role="alert">The message could not be sent. Please try again or message me on Instagram.</p>}
      <button className="pill" type="submit" disabled={!connected || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send'} <ArrowRight size={14} aria-hidden /></button>
    </form>
  )
}

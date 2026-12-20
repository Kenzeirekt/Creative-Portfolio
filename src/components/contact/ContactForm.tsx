import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { copy, inquiryTypes, site } from '../../content'

type Status = 'idle' | 'sending' | 'ok' | 'error'
export function ContactForm() {
  const [v, setV] = useState({ name: '', email: '', type: inquiryTypes[0], message: '', _gotcha: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const connected = !!site.formEndpoint || !!site.email
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value })
  const validate = () => {
    const e: Record<string, string> = {}
    if (!v.name.trim()) e.name = copy.form.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = copy.form.errEmail
    if (v.message.trim().length < 10) e.message = copy.form.errMessage
    setErr(e); return !Object.keys(e).length
  }
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!connected || !validate() || v._gotcha) return
    setStatus('sending')
    try {
      if (site.formEndpoint) {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: v.name, email: v.email, inquiry: v.type, message: v.message }) })
        if (!r.ok) throw new Error(String(r.status))
        setStatus('ok')
      } else if (site.email) {
        const subject = encodeURIComponent(`Portfolio inquiry: ${v.type}`)
        const body = encodeURIComponent(`Name: ${v.name}\nReply email: ${v.email}\nInquiry: ${v.type}\n\n${v.message}`)
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
        setStatus('ok')
      }
      setV({ name: '', email: '', type: inquiryTypes[0], message: '', _gotcha: '' })
    } catch { setStatus('error') }
  }
  if (status === 'ok') return <p className="ok" role="status">{copy.form.success}</p>
  return (
    <form onSubmit={submit} noValidate className="form" aria-describedby="fnote">
      {!connected && <p id="fnote" className="warn" role="note">{copy.form.notConnected}</p>}
      <label>{copy.form.name}<input value={v.name} onChange={set('name')} autoComplete="name" required aria-invalid={!!err.name} />{err.name && <em role="alert">{err.name}</em>}</label>
      <label>{copy.form.email}<input type="email" value={v.email} onChange={set('email')} autoComplete="email" required aria-invalid={!!err.email} />{err.email && <em role="alert">{err.email}</em>}</label>
      <label>{copy.form.type}<select value={v.type} onChange={set('type')}>{inquiryTypes.map(t => <option key={t}>{t}</option>)}</select></label>
      <label>{copy.form.message}<textarea rows={6} value={v.message} onChange={set('message')} placeholder={copy.form.messagePlaceholder} required aria-invalid={!!err.message} />{err.message && <em role="alert">{err.message}</em>}</label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="_gotcha" value={v._gotcha} onChange={set('_gotcha')} />
      {status === 'error' && <p className="bad" role="alert">{copy.form.sendError}</p>}
      <button className="pill" type="submit" disabled={!connected || status === 'sending'}>{status === 'sending' ? copy.form.sending : copy.form.send} <ArrowRight size={14} aria-hidden /></button>
    </form>
  )
}

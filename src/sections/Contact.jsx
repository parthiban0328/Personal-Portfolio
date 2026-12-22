import { useEffect, useState } from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import MagneticButton from '../components/MagneticButton'
import Toast from '../components/Toast'
import { icons } from '../lib/icons'
import { profile, socials } from '../data/profile'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name (at least 2 characters).'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' }) // "website" is a honeypot
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 5500)
    return () => clearTimeout(t)
  }, [toast])

  const notify = (type, message) => setToast({ id: Date.now(), type, message })
  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return // bots fill the hidden field
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }

    const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: key } = import.meta.env
    setSending(true)
    try {
      if (service && template && key) {
        const emailjs = (await import('@emailjs/browser')).default
        await emailjs.send(service, template, { from_name: values.name, from_email: values.email, message: values.message }, { publicKey: key })
        notify('success', `Thanks ${values.name.split(' ')[0]}, your message was sent. I'll reply soon.`)
      } else {
        // Fallback: open the visitor's mail app with the message pre-filled.
        const body = `${values.message}\n\n${values.name} (${values.email})`
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${values.name}`)}&body=${encodeURIComponent(body)}`
        notify('success', 'Opening your email app with the message ready to send.')
      }
      setValues({ name: '', email: '', message: '', website: '' })
    } catch {
      notify('error', `Your message could not be sent. Please email ${profile.email} directly.`)
    } finally {
      setSending(false)
    }
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'field--error' : ''}`}>
      <label htmlFor={`contact-${name}`}>{label}</label>
      {props.rows ? (
        <textarea id={`contact-${name}`} name={name} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `err-${name}` : undefined} {...props} />
      ) : (
        <input id={`contact-${name}`} name={name} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `err-${name}` : undefined} {...props} />
      )}
      {errors[name] && <p id={`err-${name}`} className="field__error">{errors[name]}</p>}
    </div>
  )

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" title="Contact" subtitle="Open to full stack and backend roles. Send a message and I'll get back to you." />
        <div className="contact">
          <Reveal className="contact__info glass">
            <h3>Get in touch</h3>
            <ul>
              <li><FaEnvelope aria-hidden="true" /><a className="link" href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><FaPhoneAlt aria-hidden="true" /><a className="link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
              <li><FaMapMarkerAlt aria-hidden="true" /><span>{profile.location}</span></li>
            </ul>
            <a className="link" href="https://www.google.com/maps/search/?api=1&query=Cuddalore%2C%20Tamil%20Nadu" target="_blank" rel="noopener noreferrer">View Cuddalore on the map</a>
            <ul className="socials" aria-label="Social links">
              {socials.map((s) => {
                const Icon = icons[s.id]
                return (
                  <li key={s.id}>
                    <a href={s.url} target={s.id === 'email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={s.label} className="icon-btn"><Icon aria-hidden="true" /></a>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="contact__form glass" onSubmit={onSubmit} noValidate>
              {field('name', 'Name', { type: 'text', autoComplete: 'name' })}
              {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
              {field('message', 'Message', { rows: 5 })}
              <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} /></label></div>
              <MagneticButton type="submit" disabled={sending}>
                <FaPaperPlane aria-hidden="true" /> {sending ? 'Sending...' : 'Send message'}
              </MagneticButton>
            </form>
          </Reveal>
        </div>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </section>
  )
}

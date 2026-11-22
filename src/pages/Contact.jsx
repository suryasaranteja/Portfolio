import { useState } from 'react'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { formspreeId, sendContactMessage, validateContact } from '../lib/contact'

// status: 'idle' | 'sending' | 'sent' | 'failed'
const empty = { name: '', email: '', subject: '', message: '', website: '' }

export default function Contact() {
  usePageMeta('Contact', 'Get in touch with software developer Surya Saran Teja about roles and projects.')
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      await sendContactMessage(values)
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('failed')
    }
  }

  const field = (name, label, input = 'input', type = 'text') => {
    const id = `contact-${name}`
    const error = errors[name]
    const shared = {
      id,
      name,
      value: values[name],
      onChange: update,
      className: 'field',
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${id}-error` : undefined,
    }
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block font-semibold">
          {label}
        </label>
        {input === 'textarea' ? (
          <textarea {...shared} rows={6} className="field resize-y" />
        ) : (
          <input {...shared} type={type} autoComplete={name === 'email' ? 'email' : name === 'name' ? 'name' : 'off'} />
        )}
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-orange-700 dark:text-orange-300">
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Contact"
        lead="Have a role, a project, or a question? Send a message and I’ll reply by email."
      />

      <div className="page grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        {status === 'sent' ? (
          <div role="status" className="rounded-3xl border border-line bg-surface p-8">
            <h2 className="text-2xl font-bold">Message sent</h2>
            <p className="mt-3 text-muted">Thanks for reaching out. I’ll reply to the email address you gave.</p>
            <button type="button" className="btn btn-secondary mt-6" onClick={() => setStatus('idle')}>
              Send another message
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="grid gap-5" aria-describedby={formspreeId ? undefined : 'form-offline'}>
            {!formspreeId && (
              <p id="form-offline" className="rounded-xl border border-line bg-surface p-4 text-muted">
                The form isn’t connected yet. Email me directly at{' '}
                <a href={`mailto:${profile.email}`} className="link text-fg">
                  {profile.email}
                </a>
                .
              </p>
            )}
            <div className="grid gap-5 md:grid-cols-2">
              {field('name', 'Name')}
              {field('email', 'Email', 'input', 'email')}
            </div>
            {field('subject', 'Subject')}
            {field('message', 'Message', 'textarea')}

            {/* Honeypot for bots: hidden from people and assistive technology */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
            </div>

            {status === 'failed' && (
              <p role="alert" className="rounded-xl border border-orange-300 bg-orange-50 p-4 text-orange-900 dark:border-orange-400/40 dark:bg-orange-400/10 dark:text-orange-200">
                Your message wasn’t sent. Check your connection and try again, or email me at{' '}
                <a href={`mailto:${profile.email}`} className="link">
                  {profile.email}
                </a>
                .
              </p>
            )}

            <div>
              <button type="submit" className="btn btn-primary disabled:opacity-60" disabled={status === 'sending' || !formspreeId}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </form>
        )}

        <aside>
          <h2 className="text-xl font-bold">Other ways to reach me</h2>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 font-medium hover:text-api">
                <MailIcon /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-medium hover:text-api">
                <GitHubIcon /> github.com/suryasaranteja
              </a>
            </li>
            {profile.linkedinUrl && (
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-medium hover:text-api">
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
            )}
          </ul>
          <p className="mt-8 text-muted">Based in {profile.location}. Open to full-time roles in the US.</p>
        </aside>
      </div>
    </>
  )
}

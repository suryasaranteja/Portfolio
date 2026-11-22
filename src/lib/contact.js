// A message has: name, email, subject, message, and website.
// `website` is a honeypot field: real visitors never fill it in.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address, like name@example.com.'
  if (values.subject.trim().length < 3) errors.subject = 'Add a short subject.'
  if (values.message.trim().length < 20) errors.message = 'Write at least 20 characters so I have enough context.'
  if (values.message.length > 5000) errors.message = 'Keep the message under 5,000 characters.'
  return errors
}

export const formspreeId = import.meta.env.VITE_FORMSPREE_ID || undefined

/**
 * Sends the message through Formspree, which also validates and filters spam on its server.
 * Throws if delivery fails, so the form never reports success for an undelivered message.
 */
export async function sendContactMessage(values) {
  if (!formspreeId) throw new Error('The contact form is not connected yet.')
  if (values.website) return // Honeypot filled: quietly drop likely spam

  const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: values.name.trim(),
      email: values.email.trim(),
      _subject: values.subject.trim(),
      message: values.message.trim(),
    }),
  })
  if (!response.ok) throw new Error(`Delivery failed with status ${response.status}.`)
}

import { useState, type FormEvent } from 'react'
import { CONTACT_ENDPOINT } from '../site'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  // Google does not allow the page to read its reply, so a request that
  // reaches Google counts as sent; a network failure shows the error.
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
    setStatus('sending')
    try {
      await fetch(CONTACT_ENDPOINT, { method: 'POST', mode: 'no-cors', body })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className="col-xs-12 col-sm-12 col-md-offset-1 col-md-10 col-lg-offset-2 col-lg-8">
      <div className="page">
        <header className="page-header">
          <h1 className="page-title">Contact</h1>
        </header>
        <article className="page-content">
          <div className="contact-form">
            <form id="contact-form" action={CONTACT_ENDPOINT} method="POST" onSubmit={send}>
              <div className="form-group">
                <label htmlFor="cf-name" className="sr-only">Name</label>
                <input id="cf-name" type="text" placeholder="Name" name="name" className="form-control" required />
              </div>
              <div className="form-group">
                <label htmlFor="cf-email" className="sr-only">E-mail</label>
                <input id="cf-email" type="email" placeholder="E-mail" name="email" className="form-control" required />
              </div>
              <div className="form-group">
                <label htmlFor="cf-message" className="sr-only">Message</label>
                <textarea id="cf-message" rows={8} placeholder="Message" name="message" className="form-control" style={{ resize: 'none' }} required />
              </div>
              {/* spam trap: real people never fill this in */}
              <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
              <input
                id="cf-send"
                type="submit"
                value={status === 'sending' ? 'Sending...' : 'Send'}
                disabled={status === 'sending'}
                className="btn btn-primary btn-large btn-block"
              />
              <p
                id="cf-status"
                className="text-center"
                role="status"
                aria-live="polite"
                style={{ marginTop: 15, color: status === 'failed' ? '#c62828' : '#2e7d32' }}
              >
                {status === 'sent' && 'Thanks! Your message was sent. I will get back to you soon.'}
                {status === 'failed' && 'Sorry, that did not go through. Please try again in a moment.'}
              </p>
            </form>
          </div>
        </article>
      </div>
    </div>
  )
}

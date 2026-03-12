import { useState } from 'react'
import './Contact.css'

const initialForm = {
  name: '',
  email: '',
  message: '',
}

function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [statusText, setStatusText] = useState('')

  const onInputChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const onSubmit = (event) => {
    event.preventDefault()

    const subject = `Portfolio inquiry from ${formData.name}`
    const body =
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `${formData.message}`

    window.location.href = `mailto:mopy7.in@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatusText('Your email app should open with a pre-filled message.')
    setFormData(initialForm)
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <div className="contact-copy">
          <h2>Contact</h2>
          <p>
            Have a project in mind? Send a quick message and I&apos;ll get back to you as
            soon as possible.
          </p>
        </div>
        <form className="contact-form" onSubmit={onSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={onInputChange}
            placeholder="Your name"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            placeholder="your-email@example.com"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={onInputChange}
            placeholder="Tell me about your project..."
            rows={5}
            required
          />

          <button type="submit">Send Message</button>
          {statusText ? <p className="contact-status">{statusText}</p> : null}
        </form>
      </div>
    </section>
  )
}

export default Contact

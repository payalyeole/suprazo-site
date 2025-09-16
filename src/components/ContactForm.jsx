import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'

<Helmet>
  <title>Products — SuPrazo Technologies</title>
  <meta name="description" content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist." />
  <link rel="canonical" href="https://your-live-url.com/products" />
</Helmet>


export default function ContactForm() {
const [status, setStatus] = useState('')


function handleSubmit(e) {
e.preventDefault()
const form = e.target
const data = {
name: form.name.value,
email: form.email.value,
message: form.message.value
}


// Demo only: just show a message. Later we'll wire this to Netlify/Formspree/serverless.
setStatus('Thanks — your message was received (demo).')
form.reset()


// In a real app you'd POST `data` to an API here.
}


return (
<form className="contact-form" onSubmit={handleSubmit} aria-live="polite">
<label>
Name
<input name="name" required />
</label>


<label>
Email
<input name="email" type="email" required />
</label>


<label>
Message
<textarea name="message" rows="5" required></textarea>
</label>


<button type="submit">Send</button>


{status && <p className="form-status">{status}</p>}
</form>
)
}
import { useState } from 'react';
import { Check } from 'lucide-react';
import './ContactPage.css';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Private Styling Appointment',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="eyebrow">Client Concierge</span>
          <h1 className="section-heading">Contact &amp; Appointments</h1>
          <p className="page-subtitle">
            For private styling, bespoke alterations, or order inquiries, reach
            our Dubai atelier concierge.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="contact-block">
              <span className="eyebrow">Dubai Flagship Atelier</span>
              <h2>Dubai Design District (d3)</h2>
              <p>
                Building 7, Atelier 204
                <br />
                Dubai, United Arab Emirates
              </p>
            </div>

            <div className="contact-block">
              <span className="eyebrow">Salon Hours</span>
              <p>
                Monday – Saturday: 10:00 AM – 8:00 PM GST
                <br />
                Sunday: By Private Appointment
              </p>
            </div>

            <div className="contact-block">
              <span className="eyebrow">Direct Concierge</span>
              <p>
                concierge@luxora.example
                <br />
                +971 4 000 0000
              </p>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success" role="status">
                <Check size={28} strokeWidth={1.5} />
                <h3>Inquiry Received</h3>
                <p>
                  Thank you, {form.name}. A LUXORA client advisor will respond
                  within one business day.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      subject: 'Private Styling Appointment',
                      message: '',
                    });
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@domain.com"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Inquiry Type</label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="Private Styling Appointment">
                      Private Styling Appointment
                    </option>
                    <option value="Order & Sizing Assistance">
                      Order &amp; Sizing Assistance
                    </option>
                    <option value="Press & Partnerships">
                      Press &amp; Partnerships
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How may our atelier assist you?"
                    required
                  />
                </div>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn btn-primary btn-full">
                  Send Concierge Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

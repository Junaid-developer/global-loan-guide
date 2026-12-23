import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function ContactPage({ onNavigate }) {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Calculator feedback', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#236F68]">Editorial Desk</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#102D35] leading-tight">
          Contact Us
        </h1>
        <p className="text-base leading-relaxed text-[#4C6268] max-w-2xl">
          Share feedback on our calculators, report an outdated country regulatory reference, or suggest a new educational guide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 card-elevated rounded-xl p-6 sm:p-8 bg-white">
          {submitted ? (
            <div className="py-6 space-y-4 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#2D8C83] mx-auto" aria-hidden="true" />
              <h2 className="font-serif-display text-2xl font-semibold text-[#102D35]">
                Message validated locally
              </h2>
              <p className="text-sm text-[#4C6268] max-w-md mx-auto leading-relaxed">
                Because this edition of Global Loan Guide runs entirely in your browser without a backend server, your message has <strong>not</strong> been transmitted or stored remotely. Connect a static form endpoint before deploying publicly to receive submissions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', topic: 'Calculator feedback', message: '' });
                }}
                className="rounded-md bg-[#102D35] px-5 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] cursor-pointer"
              >
                Clear form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#102D35] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className={`h-11 w-full rounded-md border px-3.5 text-sm text-[#102D35] focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-[#A13D2D] focus:ring-[#A13D2D]/15'
                      : 'border-[#CFCBC0] focus:border-[#2D8C83] focus:ring-[#2D8C83]/20'
                  }`}
                />
                {errors.name && <p role="alert" className="mt-1 text-xs text-[#9A3324]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#102D35] mb-1.5">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className={`h-11 w-full rounded-md border px-3.5 text-sm text-[#102D35] focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-[#A13D2D] focus:ring-[#A13D2D]/15'
                      : 'border-[#CFCBC0] focus:border-[#2D8C83] focus:ring-[#2D8C83]/20'
                  }`}
                />
                {errors.email && <p role="alert" className="mt-1 text-xs text-[#9A3324]">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-[#102D35] mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                  className="h-11 w-full rounded-md border border-[#CFCBC0] bg-white px-3.5 text-sm text-[#102D35] focus:border-[#2D8C83] focus:outline-none focus:ring-2 focus:ring-[#2D8C83]/20"
                >
                  <option>Calculator feedback</option>
                  <option>Country regulation correction</option>
                  <option>Editorial guide suggestion</option>
                  <option>Accessibility or technical issue</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#102D35] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Describe your question or suggestion. Please omit personal financial identifiers."
                  className={`w-full rounded-md border p-3.5 text-sm text-[#102D35] focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-[#A13D2D] focus:ring-[#A13D2D]/15'
                      : 'border-[#CFCBC0] focus:border-[#2D8C83] focus:ring-[#2D8C83]/20'
                  }`}
                />
                {errors.message && <p role="alert" className="mt-1 text-xs text-[#9A3324]">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-[#102D35] px-6 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] transition-colors cursor-pointer"
              >
                Validate message
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="card-surface rounded-lg p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#102D35]">
              <ShieldCheck className="w-5 h-5 text-[#2D8C83]" aria-hidden="true" />
              <h2 className="font-serif-display text-lg font-semibold">Safety reminder</h2>
            </div>
            <p className="text-sm text-[#4C6268] leading-relaxed">
              Do <strong>not</strong> include bank account numbers, payment card details, government identity documents, tax identifiers, or credit scores in any feedback message. Global Loan Guide cannot review individual loan applications or offer personal financial advice.
            </p>
          </div>
          <div className="rounded-lg border border-[#DFDCD0] bg-[#FAF9F5] p-5 text-xs text-[#4C6268] leading-relaxed">
            This demonstration runs completely client-side with zero backend dependencies. Messages validated here stay in your browser session only.
          </div>
        </aside>
      </div>

      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}

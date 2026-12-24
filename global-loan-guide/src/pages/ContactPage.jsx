import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/junaidrana630@gmail.com';

export function ContactPage({ onNavigate }) {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Calculator feedback', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  async function handleSubmit(e) {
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
    setSubmitError('');
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
          _subject: 'New message — Global Loan Guide',
          _replyto: form.email.trim(),
          _template: 'table',
          _honey: '',
          _url: 'https://global-loan-guide.vercel.app/contact',
        }),
      });

      const data = await response.json();
      if (!response.ok || String(data.success) !== 'true') {
        throw new Error(data.message || 'Your message could not be sent. Please try again.');
      }
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error?.name === 'AbortError'
          ? 'The email service took too long to respond. Please check your internet connection and try again.'
          : error instanceof Error
            ? error.message
            : 'A network error occurred. Please check your connection and try again.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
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
                Message sent successfully
              </h2>
              <p className="text-sm text-[#4C6268] max-w-md mx-auto leading-relaxed">
                Thank you for contacting Global Loan Guide. Your message has been submitted. We appreciate your feedback.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSubmitError('');
                  setForm({ name: '', email: '', topic: 'Calculator feedback', message: '' });
                }}
                className="rounded-md bg-[#102D35] px-5 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] cursor-pointer"
              >
                Send another message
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
                  autoComplete="name"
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
                  autoComplete="email"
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

              {submitError && (
                <p role="alert" className="rounded-md border border-[#E5B8A9] bg-[#FFF7F4] px-3.5 py-3 text-sm text-[#8B3023]">
                  {submitError}
                  {submitError.toLowerCase().includes('activation') && (
                    <span className="block mt-2">
                      Please open the FormSubmit activation email sent to the website owner, click its activation link, then return here and submit your message again.
                    </span>
                  )}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-md bg-[#102D35] px-6 py-2.5 text-sm font-semibold text-[#F7F6F1] hover:bg-[#1C424D] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {submitting ? 'Sending…' : 'Send message'}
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
            Messages are sent securely through our third-party form delivery provider. Please do not submit confidential financial or identity information.
          </div>
        </aside>
      </div>

      <DisclaimerBanner onNavigate={onNavigate} />
    </div>
  );
}

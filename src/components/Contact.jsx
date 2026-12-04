import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import Reveal from './Reveal';

export default function Contact({ profile, isHighlighted }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ state: 'loading', text: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus({
          state: 'error',
          text: data.error || 'Could not send message. Please try again.',
        });
        return;
      }

      setStatus({
        state: 'success',
        text: data.message || 'Thanks for reaching out! Your message has been received.',
      });
      setFormState({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        text: `Backend server is offline. You can still email directly at ${profile.email}.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-200/80 bg-band-light py-10 dark:border-zinc-800/80 dark:bg-band-dark sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Get In Touch
              </span>
              <div className="mt-2 flex items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                  Contact
                </h2>
                <span
                  aria-hidden="true"
                  className={`h-0.5 rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-400 ${
                    isHighlighted ? 'w-12 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </div>
            </div>
            <p className="max-w-md text-[15px] text-zinc-600 dark:text-zinc-400">
              Open to full-stack web development roles, internships, and collaborative projects.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-12">
          <Reveal delay={60} className="md:col-span-5">
            <div className="h-full space-y-3.5 rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:border-emerald-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-surface-dark sm:p-7">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Direct Details
              </h3>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 transition-colors duration-200 hover:border-emerald-400/50 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Mail size={16} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">Email</div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-sm font-medium text-zinc-800 hover:text-emerald-700 hover:underline dark:text-zinc-200 dark:hover:text-emerald-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-all duration-150 hover:border-emerald-400 hover:text-emerald-700 active:scale-95 dark:border-zinc-700 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-emerald-300"
                >
                  {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 transition-colors duration-200 hover:border-sky-400/50 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                    <Phone size={16} />
                  </span>
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">Phone</div>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-zinc-800 hover:text-sky-700 hover:underline dark:text-zinc-200 dark:hover:text-sky-300"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-all duration-150 hover:border-sky-400 hover:text-sky-700 active:scale-95 dark:border-zinc-700 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-sky-300"
                >
                  {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/40">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  <MapPin size={16} />
                </span>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Location</div>
                  <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {profile.location}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:border-emerald-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-surface-dark sm:p-7"
            >
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Send a Message
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50/50 px-4 py-2.5 text-[15px] text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-100 dark:focus:border-emerald-500 dark:focus:bg-surface-dark"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50/50 px-4 py-2.5 text-[15px] text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-100 dark:focus:border-emerald-500 dark:focus:bg-surface-dark"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    rows={4}
                    placeholder="Write your message..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full resize-y rounded-2xl border border-zinc-200 bg-zinc-50/50 px-4 py-2.5 text-[15px] text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-100 dark:focus:border-emerald-500 dark:focus:bg-surface-dark"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-[15px] font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <Send
                    size={16}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span>{status.state === 'loading' ? 'Sending...' : 'Send Message'}</span>
                </button>

                {status.state === 'success' && (
                  <p
                    role="status"
                    className="animate-fade-up rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                  >
                    {status.text}
                  </p>
                )}

                {status.state === 'error' && (
                  <p
                    role="alert"
                    className="animate-fade-up rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

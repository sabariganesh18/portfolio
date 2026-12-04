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
      className="border-t border-zinc-200/80 bg-band-light py-9 dark:border-zinc-800/80 dark:bg-band-dark sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Get In Touch
              </span>
              <div className="mt-1.5 flex items-center gap-3 sm:mt-2">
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
            <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
              Open to full-stack web development roles, internships, and collaborative projects.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          <Reveal delay={60} className="md:col-span-5">
            <div className="h-full space-y-3 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-surface-dark sm:space-y-3.5 sm:rounded-3xl sm:p-7">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Direct Details
              </h3>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 transition-colors duration-200 hover:border-emerald-400/50 dark:border-zinc-800 dark:bg-zinc-900/40 sm:rounded-2xl sm:px-4 sm:py-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 sm:h-9 sm:w-9 sm:rounded-xl">
                    <Mail size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 sm:text-xs">
                      Email
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-[13.5px] font-medium text-zinc-800 hover:text-emerald-700 hover:underline dark:text-zinc-200 dark:hover:text-emerald-300 sm:text-sm"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-all duration-150 hover:border-emerald-400 hover:text-emerald-700 active:scale-95 dark:border-zinc-700 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-emerald-300 sm:px-3"
                >
                  {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 transition-colors duration-200 hover:border-sky-400/50 dark:border-zinc-800 dark:bg-zinc-900/40 sm:rounded-2xl sm:px-4 sm:py-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 sm:h-9 sm:w-9 sm:rounded-xl">
                    <Phone size={15} />
                  </span>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 sm:text-xs">
                      Phone
                    </div>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-[13.5px] font-medium text-zinc-800 hover:text-sky-700 hover:underline dark:text-zinc-200 dark:hover:text-sky-300 sm:text-sm"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-all duration-150 hover:border-sky-400 hover:text-sky-700 active:scale-95 dark:border-zinc-700 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-sky-300 sm:px-3"
                >
                  {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 sm:h-9 sm:w-9 sm:rounded-xl">
                  <MapPin size={15} />
                </span>
                <div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 sm:text-xs">
                    Location
                  </div>
                  <div className="text-[13.5px] font-medium text-zinc-800 dark:text-zinc-200 sm:text-sm">
                    {profile.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:pt-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300 sm:py-2"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300 sm:py-2"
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
              className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-surface-dark sm:rounded-3xl sm:p-7"
            >
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Send a Message
              </h3>

              <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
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
                    autoComplete="name"
                    required
                    minLength={2}
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-base text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-100 dark:focus:border-emerald-500 dark:focus:bg-surface-dark sm:rounded-2xl sm:px-4 sm:text-[15px]"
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
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-base text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-100 dark:focus:border-emerald-500 dark:focus:bg-surface-dark sm:rounded-2xl sm:px-4 sm:text-[15px]"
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
                    className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-base text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-100 dark:focus:border-emerald-500 dark:focus:bg-surface-dark sm:rounded-2xl sm:px-4 sm:text-[15px]"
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
                    className="animate-fade-up rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 sm:rounded-2xl"
                  >
                    {status.text}
                  </p>
                )}

                {status.state === 'error' && (
                  <p
                    role="alert"
                    className="animate-fade-up rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300 sm:rounded-2xl"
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

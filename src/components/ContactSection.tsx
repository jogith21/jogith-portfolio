import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_EMAIL } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill out your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#08090d] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-wider text-[#60a5fa]">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let’s build something together
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Always open to connecting on software development projects, internships, study
              collaborations, or exploring new engineering ideas.
            </p>

            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-5">
              <p className="text-xs font-medium text-zinc-400">Direct Email</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 font-mono text-sm font-medium text-white transition-colors hover:text-[#60a5fa]"
                >
                  <Mail className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#141620] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#3b82f6]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#3b82f6]/15 text-[#60a5fa]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Message Ready to Send
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thank you, {name}. You can open your mail client to deliver this directly to{' '}
                    <span className="font-mono text-zinc-200">{CONTACT_EMAIL}</span> or send another
                    note.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `Portfolio Contact from ${name}`
                      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-white/[0.12] px-5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        required
                        className="w-full rounded-xl border border-white/[0.1] bg-[#050508] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-xl border border-white/[0.1] bg-[#050508] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about a project, opportunity, or question..."
                      required
                      className="w-full rounded-xl border border-white/[0.1] bg-[#050508] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#8b5cf6] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

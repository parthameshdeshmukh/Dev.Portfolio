import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          subject: `Portfolio inquiry from ${name}`,
          name,
          email,
          message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Bold Headline & Direct Channels */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p
                className="font-tech text-xs uppercase tracking-[0.2em] mb-4"
                style={{ color: 'var(--accent)' }}
              >
                05 / Start a Transmission
              </p>
              <h2 className="font-sans text-4xl sm:text-5xl md:text-7xl font-semibold tracking-[-0.04em] leading-[0.96]">
                Have a bold idea? Let’s{' '}
                <span className="font-editorial italic font-normal" style={{ color: 'var(--accent)' }}>
                  build it
                </span>{' '}
                sharp.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                Available for frontend engineering roles, creative web builds, freelance redesigns,
                and full-stack collaborations.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4">
              <div
                className="flex flex-wrap items-center justify-between gap-3 border p-4"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-tech text-xs sm:text-sm truncate hover:text-[var(--accent)] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-tech text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: copied ? 'var(--accent)' : 'var(--line-strong)',
                    color: copied ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-between border p-3.5 text-xs font-tech transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    Call
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border p-3.5 text-xs font-tech transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border p-3.5 text-xs font-tech transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Working Web3Forms Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="tick-frame border p-6 md:p-10 space-y-6"
              style={{ borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-card)' }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="font-tech text-[10px] uppercase tracking-[0.18em] block mb-2" style={{ color: 'var(--ink-faint)' }}>
                    01 · Your Name
                  </span>
                  <input
                    required
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                  />
                </label>

                <label className="block">
                  <span className="font-tech text-[10px] uppercase tracking-[0.18em] block mb-2" style={{ color: 'var(--ink-faint)' }}>
                    02 · Email Address
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-tech text-[10px] uppercase tracking-[0.18em] block mb-2" style={{ color: 'var(--ink-faint)' }}>
                  03 · Tell me about your project or role
                </span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Let’s build something memorable together..."
                  className="w-full border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)] resize-none"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] disabled:opacity-60"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                {status === 'sent' && (
                  <p className="font-tech text-xs" style={{ color: 'var(--accent)' }}>
                    Message received — I’ll reply soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="font-tech text-xs text-red-400">
                    Something went wrong. Email me directly above!
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Footer Signature */}
        <footer
          className="mt-24 pt-10 border-t flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <p className="font-sans text-2xl md:text-3xl font-semibold tracking-tight">
              Prathamesh<span style={{ color: 'var(--accent)' }}>.</span>
            </p>
            <p className="font-tech text-[11px] uppercase tracking-[0.16em] mt-2" style={{ color: 'var(--ink-faint)' }}>
              Designed &amp; engineered in Mumbai · © {new Date().getFullYear()}
            </p>
          </div>

          <button
            onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-tech text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--accent)]"
            style={{ color: 'var(--ink-dim)' }}
          >
            Back to top ↑
          </button>
        </footer>

        <p
          className="mt-6 text-center sm:text-left font-tech text-[10px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--ink-faint)' }}
        >
          Pit-stop hints: Press [G] to shift gears · Type &ldquo;redline&rdquo; for Track Mode · Triple-click PD® for Launch Control
        </p>
      </div>
    </section>
  );
}

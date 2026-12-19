import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, FileDown, GraduationCap, MapPin } from 'lucide-react';
import { CAPABILITIES, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 py-24 md:py-28 border-b"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Bio */}
          <div className="lg:col-span-6">
            <p
              className="font-tech text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              04 / Experience &amp; Track
            </p>
            <h2 className="font-sans text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02]">
              An engineer wired for{' '}
              <span className="font-editorial italic font-normal" style={{ color: 'var(--accent)' }}>
                clarity
              </span>{' '}
              &amp; speed.
            </h2>

            <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
              <p>
                I’m <span style={{ color: 'var(--ink)' }}>{PROFILE.fullName}</span>, a Computer
                Engineering graduate from Mumbai specializing in{' '}
                <span style={{ color: 'var(--ink)' }}>HTML5, CSS3, JavaScript (ES6+), React.js, and TypeScript</span>.
                I enjoy turning complex product requirements into fast, responsive, component-driven
                interfaces backed by reliable Node.js APIs.
              </p>
              <p>
                During my internship at <span style={{ color: 'var(--ink)' }}>JP IT Staffing</span>,
                I built AI-powered recruitment automation workflows combining React/TypeScript UIs,
                Node.js REST APIs, Playwright data extraction, and tailored ATS resume pipelines.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-tech text-[11px]"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                {PROFILE.location}
              </span>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-tech text-[11px]"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                <GraduationCap className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                B.E. Computer Engineering · 7.0 CGPA
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Internship Experience + Education */}
          <div className="lg:col-span-6 space-y-6">
            {/* Experience Card */}
            {PROFILE.experience.map((exp) => (
              <div
                key={exp.company}
                className="tick-frame border p-6 md:p-8"
                style={{ borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-card)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.16em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                    Experience
                  </span>
                  <span className="font-tech text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                    {exp.period} · {exp.mode}
                  </span>
                </div>
                <h3 className="font-sans text-xl font-semibold tracking-tight">{exp.role}</h3>
                <p className="font-editorial italic text-lg mt-0.5" style={{ color: 'var(--ink-dim)' }}>
                  {exp.company}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Academic Track */}
            <div className="border p-6 md:p-8" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}>
              <p className="font-tech text-xs uppercase tracking-[0.18em] mb-5" style={{ color: 'var(--ink-faint)' }}>
                Education
              </p>
              <div className="space-y-5">
                {PROFILE.education.map((edu, idx) => (
                  <div
                    key={edu.degree}
                    className={`flex gap-4 ${idx < PROFILE.education.length - 1 ? 'border-b pb-5' : ''}`}
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span className="font-tech text-xs mt-1 shrink-0" style={{ color: 'var(--accent)' }}>
                      0{idx + 1}
                    </span>
                    <div className="w-full">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-sans text-base md:text-lg font-semibold tracking-tight">{edu.degree}</h3>
                        <span className="font-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm mt-0.5" style={{ color: 'var(--ink-dim)' }}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Engine Room — Capabilities Bento */}
        <div className="mt-16">
          <p className="font-tech text-xs uppercase tracking-[0.18em] mb-6" style={{ color: 'var(--ink-dim)' }}>
            The Engine Room — Core Stack &amp; Tools
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="tick-frame border p-6 flex flex-col justify-between transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-card)' }}
              >
                <div>
                  <span className="font-tech text-xs" style={{ color: 'var(--accent)' }}>
                    {cap.id}
                  </span>
                  <h3 className="font-sans text-xl font-semibold tracking-tight mt-3">
                    {cap.title}
                  </h3>
                  <p className="font-editorial italic text-base mt-1" style={{ color: 'var(--ink-dim)' }}>
                    {cap.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {cap.items.map((item) => (
                    <span
                      key={item}
                      className="font-tech text-[10px] px-2.5 py-1 border rounded-sm"
                      style={{ borderColor: 'var(--line)', color: 'var(--ink-dim)' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

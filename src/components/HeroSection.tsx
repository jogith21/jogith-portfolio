import { ArrowRight, Code2, Database, Layers, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#050508] pt-12 pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Subtle architectural ambient glow constrained to background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#3b82f6]/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 h-80 w-80 rounded-full bg-[#8b5cf6]/[0.08] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Two-column Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-4 text-sm font-medium tracking-wide text-[#60a5fa]">
              Computer Science Student <span className="mx-1.5 text-zinc-600">|</span>{' '}
              <span className="text-[#a78bfa]">Aspiring Software Developer</span>
            </p>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Jogith Vijay
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              I enjoy building practical digital solutions, exploring new technologies and turning
              ideas into working applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.14] bg-[#0d0e14] px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-[#8b5cf6]/60 hover:bg-[#141620] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Developer Workstation Visual + Code Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d0e14]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Dark minimalist developer workstation with wireframe architecture monitor"
                fallbackLabel="Developer Workspace"
                className="h-full w-full object-cover lg:min-h-[400px]"
              />

              {/* Measured bottom gradient scrim for legible overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050508]/95 via-[#050508]/35 to-transparent"
              />

              {/* Crisp Developer Code Card Overlay */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/[0.1] bg-[#0b0c12]/90 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <div className="mb-2 flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono text-zinc-300">developer_profile.ts</span>
                  <span className="font-mono text-[#60a5fa]">TypeScript · React · SQL</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-300">
                  <code>
                    <span className="text-[#a78bfa]">const</span>{' '}
                    <span className="text-[#60a5fa]">developer</span> = {'{\n'}
                    {'  '}name: <span className="text-zinc-100">'Jogith Vijay'</span>,{'\n'}
                    {'  '}focus: [<span className="text-zinc-100">'Software Dev'</span>,{' '}
                    <span className="text-zinc-100">'Web Apps'</span>,{' '}
                    <span className="text-zinc-100">'Databases'</span>],{'\n'}
                    {'  '}stack: [<span className="text-zinc-100">'C'</span>,{' '}
                    <span className="text-zinc-100">'Python'</span>,{' '}
                    <span className="text-zinc-100">'React'</span>,{' '}
                    <span className="text-zinc-100">'MySQL'</span>,{' '}
                    <span className="text-zinc-100">'Supabase'</span>]{'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Focus Summary Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#0b0c11] p-4 transition-colors duration-150 hover:border-[#3b82f6]/40">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3b82f6]/10 text-[#60a5fa]">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-white">Core Programming</h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Foundational problem solving and systems logic with C and Python.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#0b0c11] p-4 transition-colors duration-150 hover:border-[#8b5cf6]/40">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8b5cf6]/10 text-[#a78bfa]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-white">Frontend Craft</h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Responsive web interfaces built with HTML, CSS, JavaScript, and React.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#0b0c11] p-4 transition-colors duration-150 hover:border-[#3b82f6]/40">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3b82f6]/10 text-[#60a5fa]">
              <Database className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-white">Data Architecture</h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Structured relational design and backend storage with SQL, MySQL, and Supabase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

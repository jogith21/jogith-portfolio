import { Compass, Dumbbell, Lightbulb, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [Terminal, Compass, Lightbulb, Dumbbell];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-white/[0.08] bg-[#08090d] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-wider text-[#60a5fa]">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Curious builder focused on practical software
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
              <p>
                I am a Computer Science student with a strong interest in programming and
                end-to-end software development. Whether designing responsive interfaces or
                structuring relational databases, I enjoy turning ideas into clean, working
                applications.
              </p>
              <p>
                Learning new technologies keeps me energized—I like exploring how modern tools
                work under the hood and applying them to solve real-world problems with clarity and
                purpose.
              </p>
              <p className="text-zinc-400">
                Away from my desk, I stay grounded and active by playing sports, training regularly
                at the gym, and discovering new places, ideas, and skills.
              </p>
            </div>
          </motion.div>

          {/* Structured Focus Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index] ?? Terminal;
              const isPurpleAccent = index % 2 === 1;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-[#12141d]"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-200 ${
                      isPurpleAccent
                        ? 'bg-[#8b5cf6]/12 text-[#a78bfa] group-hover:bg-[#8b5cf6]/20'
                        : 'bg-[#3b82f6]/12 text-[#60a5fa] group-hover:bg-[#3b82f6]/20'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

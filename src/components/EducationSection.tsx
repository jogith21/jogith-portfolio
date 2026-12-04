import { useEffect, useState } from 'react';
import { Calendar, Check, GraduationCap, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { DEFAULT_EDUCATION, type EducationEntry } from '../data/portfolioData';

const STORAGE_KEY = 'jogith_portfolio_education_v1';

export function EducationSection() {
  const [entries, setEntries] = useState<EducationEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default editable placeholders
    }
    return DEFAULT_EDUCATION;
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<EducationEntry | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota issues
    }
  }, [entries]);

  const startEdit = (entry: EducationEntry) => {
    setEditingId(entry.id);
    setDraft({ ...entry });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
  };

  const saveEdit = () => {
    if (!draft) return;
    setEntries((prev) =>
      prev.map((item) =>
        item.id === draft.id
          ? {
              ...draft,
              collegeName: draft.collegeName.trim() || '[College / University Name]',
              degreeAndDepartment:
                draft.degreeAndDepartment.trim() || '[Degree and Department]',
              academicYear: draft.academicYear.trim() || '[Academic Year]',
              graduationYear: draft.graduationYear.trim() || '[Graduation Year]',
              notes: draft.notes.trim(),
            }
          : item
      )
    );
    setEditingId(null);
    setDraft(null);
  };

  const addEntry = () => {
    const newEntry: EducationEntry = {
      id: `edu-${Date.now()}`,
      collegeName: '[Institution / College Name]',
      degreeAndDepartment: '[Degree / Program & Department]',
      academicYear: '[Academic Year / Duration]',
      graduationYear: '[Graduation Year]',
      notes: 'Add relevant coursework, specializations, or academic milestones.',
    };
    setEntries((prev) => [...prev, newEntry]);
    startEdit(newEntry);
  };

  const removeEntry = (id: string) => {
    if (entries.length <= 1) return;
    setEntries((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      cancelEdit();
    }
  };

  const resetPlaceholders = () => {
    setEntries(DEFAULT_EDUCATION);
    setEditingId(null);
    setDraft(null);
  };

  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#050508] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#a78bfa]">Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Academic Timeline
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Structured academic timeline with editable fields so you can customize your college,
              degree, department, and graduation timeline directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={addEntry}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0d0e14] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#3b82f6]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
              <span>Add Entry</span>
            </button>

            <button
              type="button"
              onClick={resetPlaceholders}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.08] bg-transparent px-3.5 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Placeholders</span>
            </button>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[19px] before:w-px before:bg-gradient-to-b before:from-[#3b82f6]/60 before:via-[#8b5cf6]/50 before:to-white/10">
          {entries.map((entry, idx) => {
            const isEditing = editingId === entry.id && draft !== null;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 sm:pl-14"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#3b82f6]/40 bg-[#0d0e14] text-[#60a5fa]"
                >
                  <GraduationCap className="h-4 w-4" />
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-6 transition-colors duration-200 hover:border-white/[0.16]">
                  {isEditing && draft ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`college-${entry.id}`}
                            className="mb-1.5 block text-xs font-medium text-zinc-400"
                          >
                            College Name
                          </label>
                          <input
                            id={`college-${entry.id}`}
                            type="text"
                            value={draft.collegeName}
                            onChange={(e) =>
                              setDraft({ ...draft, collegeName: e.target.value })
                            }
                            placeholder="[College / University Name]"
                            className="w-full rounded-lg border border-white/[0.12] bg-[#050508] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#3b82f6] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`degree-${entry.id}`}
                            className="mb-1.5 block text-xs font-medium text-zinc-400"
                          >
                            Degree & Department
                          </label>
                          <input
                            id={`degree-${entry.id}`}
                            type="text"
                            value={draft.degreeAndDepartment}
                            onChange={(e) =>
                              setDraft({ ...draft, degreeAndDepartment: e.target.value })
                            }
                            placeholder="[Degree and Department]"
                            className="w-full rounded-lg border border-white/[0.12] bg-[#050508] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#3b82f6] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`academic-${entry.id}`}
                            className="mb-1.5 block text-xs font-medium text-zinc-400"
                          >
                            Academic Year
                          </label>
                          <input
                            id={`academic-${entry.id}`}
                            type="text"
                            value={draft.academicYear}
                            onChange={(e) =>
                              setDraft({ ...draft, academicYear: e.target.value })
                            }
                            placeholder="[Academic Year]"
                            className="w-full rounded-lg border border-white/[0.12] bg-[#050508] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#8b5cf6] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`graduation-${entry.id}`}
                            className="mb-1.5 block text-xs font-medium text-zinc-400"
                          >
                            Graduation Year
                          </label>
                          <input
                            id={`graduation-${entry.id}`}
                            type="text"
                            value={draft.graduationYear}
                            onChange={(e) =>
                              setDraft({ ...draft, graduationYear: e.target.value })
                            }
                            placeholder="[Expected Graduation Year]"
                            className="w-full rounded-lg border border-white/[0.12] bg-[#050508] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#8b5cf6] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor={`notes-${entry.id}`}
                          className="mb-1.5 block text-xs font-medium text-zinc-400"
                        >
                          Focus & Coursework Notes
                        </label>
                        <textarea
                          id={`notes-${entry.id}`}
                          rows={2}
                          value={draft.notes}
                          onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                          className="w-full rounded-lg border border-white/[0.12] bg-[#050508] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#3b82f6] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Cancel</span>
                        </button>
                        <button
                          type="button"
                          onClick={saveEdit}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Save Details</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 text-[#60a5fa]">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{entry.academicYear}</span>
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="text-[#a78bfa]">{entry.graduationYear}</span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-white">
                          {entry.degreeAndDepartment}
                        </h3>

                        <p className="text-sm font-medium text-zinc-300">{entry.collegeName}</p>

                        {entry.notes && (
                          <p className="pt-1 text-sm leading-relaxed text-zinc-400">
                            {entry.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(entry)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#141620] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#3b82f6]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] whitespace-nowrap"
                        >
                          <Pencil className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                          <span>Edit Details</span>
                        </button>

                        {entries.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeEntry(entry.id)}
                            aria-label="Remove education entry"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-transparent text-zinc-400 transition-colors hover:border-rose-500/40 hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  Lightbulb,
  Target,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Clock,
  Sparkles,
  Calculator,
  Eye,
  Compass,
  Award,
} from 'lucide-react';
import { Physics12TopicContent } from '@/lib/physics12-types';
import { useUser } from '@/contexts/UserContext';
import Physics12Illustration from '@/components/Physics12Illustration';

type LearningTab = 'materi' | 'simulasi' | 'latihan';

interface Physics12LearningShellProps {
  content: Physics12TopicContent;
  children: React.ReactNode;
}

function normalizeTab(value: string | null): LearningTab {
  if (value === 'simulasi' || value === 'latihan' || value === 'materi') {
    return value;
  }
  return 'materi';
}

export default function Physics12LearningShell({
  content,
  children,
}: Physics12LearningShellProps) {
  const searchParams = useSearchParams();
  const urlTab = normalizeTab(searchParams.get('tab'));

  const [tabOverride, setTabOverride] = useState<{
    sourceUrlTab: LearningTab;
    tab: LearningTab;
  } | null>(null);
  const activeTab =
    tabOverride && tabOverride.sourceUrlTab === urlTab ? tabOverride.tab : urlTab;
  const [showSimGuide, setShowSimGuide] = useState(true);
  const [checkedExperiments, setCheckedExperiments] = useState<Record<number, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({ 0: true });
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [bonusAwarded, setBonusAwarded] = useState(false);

  const { completedModules, addScore, markModuleCompleted, isMounted } = useUser();
  const isCompleted = isMounted && completedModules.includes(content.simulationType);

  const switchTab = (tab: LearningTab) => {
    setTabOverride({ sourceUrlTab: urlTab, tab });
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', tab);
      window.history.replaceState(null, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleExperiment = (idx: number) => {
    setCheckedExperiments((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    const nextAnswers = { ...selectedAnswers, [questionIndex]: optionIndex };
    setSelectedAnswers(nextAnswers);

    const allAnsweredCorrectly =
      content.quickCheck.length > 0 &&
      content.quickCheck.every((q, idx) => nextAnswers[idx] === q.correctIndex);

    if (allAnsweredCorrectly) {
      markModuleCompleted(content.simulationType);
      if (!bonusAwarded && typeof window !== 'undefined') {
        const bonusKey = `eduvisio_physics12_quiz_${content.simulationType}`;
        if (localStorage.getItem(bonusKey) !== 'done') {
          localStorage.setItem(bonusKey, 'done');
          addScore(50);
          setBonusAwarded(true);
        }
      }
    }
  };

  const completedExpCount = Object.values(checkedExperiments).filter(Boolean).length;
  const correctQuizCount = content.quickCheck.filter(
    (q, idx) => selectedAnswers[idx] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Top Learning Navigation Bar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 text-xs font-bold uppercase tracking-wider">
                {content.chapter}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                <Clock className="h-3.5 w-3.5" /> {content.estimatedTime}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 text-xs font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Materi Dikuasai
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
              {content.title}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {content.tagline}
            </p>
          </div>
        </div>

        {/* 3-Step Learning Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
          <button
            type="button"
            onClick={() => switchTab('materi')}
            className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-xl text-sm font-bold transition-all border ${
              activeTab === 'materi'
                ? 'bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-500/20'
                : 'bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-950/30'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>1. Materi &amp; Konsep</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('simulasi')}
            className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-xl text-sm font-bold transition-all border ${
              activeTab === 'simulasi'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/20'
                : 'bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
            }`}
          >
            <FlaskConical className="h-4 w-4 shrink-0" />
            <span>2. Simulasi &amp; Eksperimen</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('latihan')}
            className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-xl text-sm font-bold transition-all border ${
              activeTab === 'latihan'
                ? 'bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-500/20'
                : 'bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-amber-50 dark:hover:bg-amber-950/30'
            }`}
          >
            <ClipboardCheck className="h-4 w-4 shrink-0" />
            <span>3. Contoh Soal &amp; Kuis</span>
          </button>
        </div>
      </div>

      {/* TAB 1: COMPREHENSIVE THEORY */}
      {activeTab === 'materi' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Big Idea & Objectives */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-gradient-to-br from-purple-600 via-indigo-600 to-violet-700 rounded-3xl p-6 sm:p-7 text-white shadow-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Gagasan Inti (Big Idea)
              </div>
              <p className="text-base sm:text-lg font-medium leading-relaxed text-white/95">
                {content.bigIdea}
              </p>
              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-purple-100">
                  Pahami konsep dasarnya di sini, lalu buktikan sendiri di simulasi!
                </span>
                <button
                  type="button"
                  onClick={() => switchTab('simulasi')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-purple-700 rounded-xl text-xs sm:text-sm font-bold hover:bg-purple-50 transition-colors shadow-sm"
                >
                  Coba Simulasi Sekarang <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
                <Target className="h-5 w-5 text-purple-500" /> Tujuan Belajar
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300">
                {content.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Real-World Analogy */}
          <div className="bg-amber-50 dark:bg-amber-950/25 rounded-3xl border border-amber-200 dark:border-amber-900/50 p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 shrink-0">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Analogi Kehidupan Sehari-Hari
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
                  {content.analogy.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {content.analogy.story}
                </p>
                <div className="mt-2 p-3 rounded-xl bg-white/80 dark:bg-gray-900/70 border border-amber-200/70 dark:border-amber-800/40 text-sm text-amber-900 dark:text-amber-200">
                  <strong>Hubungannya dengan Simulasi:</strong> {content.analogy.connection}
                </div>
                {content.analogy.illustration && (
                  <Physics12Illustration
                    id={content.analogy.illustration.id}
                    title={content.analogy.illustration.title}
                    caption={content.analogy.illustration.caption}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Core Concepts */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-purple-500" /> Pembahasan Teori Mendalam
            </h2>
            <div className="space-y-5">
              {content.concepts.map((concept, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 space-y-2.5"
                >
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                    {concept.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    {concept.body}
                  </p>
                  {concept.illustration && (
                    <Physics12Illustration
                      id={concept.illustration.id}
                      title={concept.illustration.title}
                      caption={concept.illustration.caption}
                    />
                  )}
                  {concept.highlight && (
                    <div className="mt-2 p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/50 text-sm text-purple-900 dark:text-purple-200">
                      <strong className="text-purple-700 dark:text-purple-300">Kunci Paham: </strong>
                      {concept.highlight}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Formula Breakdown */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Calculator className="h-5 w-5 text-indigo-500" /> Bedah Rumus, Variabel &amp; Satuan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {content.formulas.map((formula, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                      {formula.name}
                    </div>
                    <div className="font-mono text-base sm:text-lg font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-900 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-center overflow-x-auto">
                      {formula.expression}
                    </div>
                    <div className="mt-4 space-y-2">
                      {formula.variables.map((v, vIdx) => (
                        <div
                          key={vIdx}
                          className="flex items-start justify-between gap-3 text-xs sm:text-sm border-b border-slate-200/70 dark:border-slate-700/70 pb-1.5 last:border-b-0"
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 rounded shrink-0">
                              {v.symbol}
                            </span>
                            <span className="text-gray-700 dark:text-gray-300">{v.meaning}</span>
                          </div>
                          <span className="font-mono text-xs text-gray-500 dark:text-gray-400 shrink-0">
                            {v.unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/50 text-xs sm:text-sm text-sky-900 dark:text-sky-200">
                    <strong>Cara Membaca Rumus:</strong> {formula.readingTip}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Common Misconceptions */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-rose-500" /> Hati-Hati Miskonsepsi!
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.misconceptions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-2"
                >
                  <p className="text-sm text-rose-800 dark:text-rose-300">
                    <strong>Anggapan Keliru:</strong> &ldquo;{item.myth}&rdquo;
                  </p>
                  <p className="text-sm text-emerald-800 dark:text-emerald-300 font-semibold">
                    <strong>Fakta Fisika:</strong> {item.truth}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Summary & CTA */}
          <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-3xl border border-emerald-200 dark:border-emerald-900/50 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 flex-1">
              <h3 className="font-extrabold text-lg text-emerald-900 dark:text-emerald-200">
                Rangkuman Inti Sebelum Mencoba Simulasi
              </h3>
              <ul className="space-y-1.5 text-sm text-emerald-800 dark:text-emerald-300">
                {content.summary.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => switchTab('simulasi')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all shrink-0"
            >
              Buktikan di Simulasi <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: SIMULATION + GUIDED THEORY BRIDGE */}
      {activeTab === 'simulasi' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Guided Experiment Bridge Card */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-emerald-200 dark:border-emerald-900/60 shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSimGuide((prev) => !prev)}
              className="w-full flex items-center justify-between px-6 py-4 bg-emerald-50/80 dark:bg-emerald-950/30 text-left hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Compass className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div>
                  <h2 className="font-extrabold text-gray-900 dark:text-white text-sm sm:text-base">
                    Panduan Memahami Teori Lewat Simulasi
                  </h2>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {completedExpCount}/{content.simulationGuide.experiments.length} misi eksperimen dicentang • Klik untuk {showSimGuide ? 'menyembunyikan' : 'membuka'} panduan
                  </p>
                </div>
              </div>
              {showSimGuide ? (
                <ChevronUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              ) : (
                <ChevronDown className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
            </button>

            {showSimGuide && (
              <div className="p-6 space-y-5 border-t border-emerald-100 dark:border-emerald-900/40">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {content.simulationGuide.intro}
                </p>

                {/* Visual Legend */}
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-emerald-500" /> Arti Elemen Visual di Layar Simulasi
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {content.simulationGuide.visualLegend.map((legend, idx) => (
                      <div
                        key={idx}
                        className="bg-white dark:bg-gray-900 p-3 rounded-xl border border-gray-100 dark:border-gray-800 text-xs sm:text-sm"
                      >
                        <div className="font-bold text-gray-900 dark:text-white mb-0.5">
                          {legend.element}
                        </div>
                        <div className="text-gray-600 dark:text-gray-400 leading-snug">
                          {legend.meaning}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guided Experiments */}
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Misi Eksperimen Terpandu (Lakukan pada Simulasi di Bawah)
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.simulationGuide.experiments.map((exp, idx) => {
                      const done = Boolean(checkedExperiments[idx]);
                      return (
                        <div
                          key={idx}
                          className={`p-4 rounded-2xl border transition-all ${
                            done
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                              : 'bg-gray-50/70 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                              {exp.title}
                            </h3>
                            <button
                              type="button"
                              onClick={() => toggleExperiment(idx)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                                done
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                              }`}
                            >
                              {done ? '✓ Selesai' : 'Tandai Dicoba'}
                            </button>
                          </div>
                          <div className="space-y-1.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                            <p>
                              <strong className="text-purple-700 dark:text-purple-300">1. Aksi:</strong> {exp.steps}
                            </p>
                            <p>
                              <strong className="text-sky-700 dark:text-sky-300">2. Amati:</strong> {exp.observe}
                            </p>
                            <p>
                              <strong className="text-emerald-700 dark:text-emerald-300">3. Penjelasan Teori:</strong> {exp.whyItHappens}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Simulation Component */}
          <div className="bg-white/60 dark:bg-gray-900/40 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            {children}
          </div>

          {/* Bottom Navigation CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
            <button
              type="button"
              onClick={() => switchTab('materi')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <BookOpen className="h-4 w-4" /> Kembali ke Materi &amp; Rumus
            </button>
            <button
              type="button"
              onClick={() => switchTab('latihan')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-colors shadow-sm"
            >
              Lanjut: Contoh Soal &amp; Cek Pemahaman <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: WORKED EXAMPLES & QUICK CHECK QUIZ */}
      {activeTab === 'latihan' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Worked Examples */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-amber-500" /> Contoh Soal &amp; Pembahasan Bertahap
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Coba pahami pola Diketahui → Ditanya → Langkah Hitung sebelum membuka pembahasan soal kedua.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {content.workedExamples.map((ex, idx) => {
                const isRevealed = Boolean(revealedSolutions[idx]);
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            ex.level === 'Dasar'
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                              : 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                          }`}
                        >
                          Level {ex.level}
                        </span>
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                          Contoh {idx + 1}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-base">
                        {ex.title}
                      </h3>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {ex.question}
                      </p>

                      {ex.illustration && (
                        <Physics12Illustration
                          id={ex.illustration.id}
                          title={ex.illustration.title}
                          caption={ex.illustration.caption}
                        />
                      )}

                      {isRevealed && (
                        <div className="mt-3 p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-3 text-sm animate-in fade-in duration-200">
                          <div>
                            <div className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
                              Diketahui:
                            </div>
                            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-0.5">
                              {ex.known.map((item, kIdx) => (
                                <li key={kIdx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <div className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
                              Ditanya:
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">{ex.asked}</p>
                          </div>
                          <div>
                            <div className="text-xs font-bold uppercase text-amber-600 dark:text-amber-400 mb-1">
                              Langkah Penyelesaian:
                            </div>
                            <ol className="list-decimal list-inside text-gray-700 dark:text-gray-300 space-y-1 font-mono text-xs sm:text-sm">
                              {ex.steps.map((step, sIdx) => (
                                <li key={sIdx}>{step}</li>
                              ))}
                            </ol>
                          </div>
                          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-200 font-semibold">
                            Jawaban: {ex.answer}
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    >
                      {isRevealed ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Quick Check */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5 text-emerald-500" /> Cek Pemahaman Cepat
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Jawab seluruh pertanyaan dengan benar untuk menandai topik ini selesai (+50 PTS bonus).
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800/50 self-start">
                Benar: {correctQuizCount} / {content.quickCheck.length}
              </div>
            </div>

            <div className="space-y-5">
              {content.quickCheck.map((q, qIdx) => {
                const chosen = selectedAnswers[qIdx];
                const hasAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={qIdx}
                    className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 space-y-4"
                  >
                    <p className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isRightOption = optIdx === q.correctIndex;

                        let btnClass =
                          'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-purple-400';

                        if (hasAnswered) {
                          if (isRightOption) {
                            btnClass =
                              'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold';
                          } else if (isSelected) {
                            btnClass =
                              'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-800 dark:text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(qIdx, optIdx)}
                            className={`text-left px-4 py-3 rounded-xl border text-sm transition-all ${btnClass}`}
                          >
                            <span className="font-mono font-bold mr-2">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div
                        className={`p-3.5 rounded-xl text-sm border ${
                          isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                            : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                        }`}
                      >
                        <strong>{isCorrect ? 'Tepat sekali! ' : 'Belum tepat. '}</strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {correctQuizCount === content.quickCheck.length && content.quickCheck.length > 0 && (
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <Award className="h-8 w-8 text-amber-300 shrink-0" />
                  <div>
                    <div className="font-extrabold text-base">
                      Selamat! Topik &ldquo;{content.title}&rdquo; Selesai Dikuasai
                    </div>
                    <div className="text-xs sm:text-sm text-emerald-100">
                      Progres topik telah tersimpan (+50 PTS bonus pemahaman).
                    </div>
                  </div>
                </div>
                <Link
                  href="/subject/fisika-12"
                  className="px-4 py-2 bg-white text-emerald-700 font-bold text-sm rounded-xl hover:bg-emerald-50 transition-colors shrink-0"
                >
                  Pilih Bab Lainnya
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

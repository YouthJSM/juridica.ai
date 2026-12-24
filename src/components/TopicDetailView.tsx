import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Lightbulb,
  MapPin,
  RotateCcw,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { GUIDE_STEPS } from '../data/guideSteps';
import type { Language, TopicId, TranslationPack } from '../types';
import { TopicIcon } from './TopicIcon';

interface TopicDetailViewProps {
  lang: Language;
  t: TranslationPack;
  topicId: TopicId;
  checkedItems: Record<string, boolean>;
  completedSteps: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onToggleStep: (key: string) => void;
  onResetTopicChecks: (topicId: TopicId, total: number) => void;
  onAskNavigator: (prompt: string) => void;
}

export function TopicDetailView({
  lang,
  t,
  topicId,
  checkedItems,
  completedSteps,
  onToggleCheck,
  onToggleStep,
  onResetTopicChecks,
  onAskNavigator,
}: TopicDetailViewProps) {
  const topic = t.topics.find((item) => item.id === topicId) ?? t.topics[0];
  const steps = GUIDE_STEPS[topic.id];
  const [expandedStep, setExpandedStep] = useState<number>(0);

  const totalDocs = topic.checklist.length;
  const doneDocs = topic.checklist.filter(
    (_, idx) => !!checkedItems[`${topic.id}_${idx}`]
  ).length;
  const docsProgressPct =
    totalDocs > 0 ? Math.round((doneDocs / totalDocs) * 100) : 0;

  const totalSteps = steps.length;
  const doneSteps = steps.filter(
    (_, idx) => !!completedSteps[`${topic.id}_step_${idx}`]
  ).length;
  const stepsProgressPct =
    totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="view-enter max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-5 lg:pt-10 pb-10 lg:pb-16">
      <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
        {/* Left/Main column: Overview + Visual Stepper + Checklist */}
        <div className="space-y-4 lg:space-y-6 lg:col-span-7">
          {/* Guide Overview Card */}
          <div className="bg-white rounded-2xl p-5 lg:p-6 border border-[#E5EBE7] shadow-card space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center shrink-0">
                <TopicIcon id={topic.id} className="w-5 h-5" />
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold uppercase tracking-wider">
                {t.topicDetail.approxBadge}
              </span>
            </div>

            <div>
              <h1 className="font-display font-extrabold text-[22px] lg:text-[26px] text-[#18211C] leading-tight tracking-tight">
                {topic.title}
              </h1>
              <p className="text-[13.5px] lg:text-[14.5px] text-[#4A5A50] leading-relaxed mt-1.5">
                {topic.fullDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-start gap-2.5 bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl px-3 py-2.5">
                <Clock
                  className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <div className="min-w-0">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50] block">
                    {t.topicDetail.timelineLabel}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#18211C]">
                    {topic.timeline}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl px-3 py-2.5">
                <Wallet
                  className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <div className="min-w-0">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50] block">
                    {t.topicDetail.costLabel}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#18211C]">
                    {topic.costEstimate}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Step-by-Step Stepper */}
          <div className="bg-white rounded-2xl p-5 lg:p-6 border border-[#E5EBE7] shadow-card space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-[15.5px] lg:text-[17px] text-[#18211C]">
                  {t.topicDetail.stepperTitle}
                </h2>
                <p className="text-[11.5px] lg:text-[12.5px] font-semibold text-[#145A32] mt-0.5">
                  {t.topicDetail.stepperSubtitle(doneSteps, totalSteps)}
                </p>
              </div>
              <span className="text-[12px] font-extrabold text-[#145A32]">
                {stepsProgressPct}%
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#E6F4EC] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#145A32] transition-all duration-300"
                style={{ width: `${stepsProgressPct}%` }}
              />
            </div>

            <ol className="space-y-2.5">
              {steps.map((step, idx) => {
                const key = `${topic.id}_step_${idx}`;
                const isDone = !!completedSteps[key];
                const isExpanded = expandedStep === idx;

                return (
                  <li
                    key={key}
                    className={`rounded-2xl border transition ${
                      isDone
                        ? 'bg-[#E6F4EC]/55 border-[#CFE5D8]'
                        : 'bg-[#F8FAF9]/60 border-[#E5EBE7]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedStep(isExpanded ? -1 : idx)}
                      className="w-full p-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[11.5px] font-extrabold shrink-0 transition ${
                            isDone
                              ? 'bg-[#145A32] text-white'
                              : 'bg-white border border-[#CFE5D8] text-[#145A32]'
                          }`}
                        >
                          {isDone ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          ) : (
                            idx + 1
                          )}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A5A50] block">
                            {t.topicDetail.stepPrefix} {idx + 1} ·{' '}
                            {step.duration[lang]}
                          </span>
                          <span
                            className={`font-display font-bold text-[13.5px] leading-snug block ${
                              isDone
                                ? 'line-through text-[#4A5A50]'
                                : 'text-[#18211C]'
                            }`}
                          >
                            {step.title[lang]}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#145A32] shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2.4}
                      />
                    </button>

                    <div className="accordion-panel" data-open={isExpanded}>
                      <div className="accordion-inner">
                        <div className="px-3.5 pb-3.5 pt-1 pl-[52px] space-y-2.5">
                          <p className="text-[12.5px] lg:text-[13px] text-[#4A5A50] leading-relaxed">
                            {step.detail[lang]}
                          </p>
                          <button
                            type="button"
                            onClick={() => onToggleStep(key)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-bold border transition cursor-pointer ${
                              isDone
                                ? 'bg-[#145A32] border-[#145A32] text-white'
                                : 'bg-white border-[#CFE5D8] text-[#145A32] hover:bg-[#E6F4EC]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                            <span>
                              {isDone
                                ? t.topicDetail.completed
                                : t.topicDetail.markDone}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Interactive Documents Needed Checklist */}
          <div className="bg-white rounded-2xl p-5 lg:p-6 border border-[#E5EBE7] shadow-card space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-[15.5px] lg:text-[17px] text-[#18211C]">
                  {t.topicDetail.checklistTitle}
                </h2>
                <p className="text-[11.5px] lg:text-[12.5px] font-semibold text-[#145A32] mt-0.5">
                  {t.topicDetail.progressLabel(doneDocs, totalDocs)}
                </p>
              </div>
              {doneDocs > 0 && (
                <button
                  type="button"
                  onClick={() => onResetTopicChecks(topic.id, totalDocs)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAF9] hover:bg-[#E6F4EC] text-[#4A5A50] hover:text-[#145A32] text-[11px] font-semibold border border-[#E5EBE7] transition cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={2.2} />
                  <span>{t.topicDetail.resetChecklist}</span>
                </button>
              )}
            </div>

            <div className="h-2 w-full rounded-full bg-[#E6F4EC] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#145A32] transition-all duration-300"
                style={{ width: `${docsProgressPct}%` }}
              />
            </div>

            <ul className="space-y-1.5">
              {topic.checklist.map((item, idx) => {
                const key = `${topic.id}_${idx}`;
                const checked = !!checkedItems[key];
                return (
                  <li key={key}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onToggleCheck(key)}
                      className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl border transition active:scale-[0.99] cursor-pointer ${
                        checked
                          ? 'bg-[#E6F4EC]/75 border-[#CFE5D8]'
                          : 'bg-white border-transparent hover:bg-[#F8FAF9] hover:border-[#E5EBE7]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                          checked
                            ? 'bg-[#145A32] border-[#145A32] text-white'
                            : 'bg-white border-[#B9C7BF]'
                        }`}
                      >
                        {checked && (
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        )}
                      </span>
                      <span
                        className={`text-[13px] lg:text-[13.5px] leading-snug ${
                          checked
                            ? 'line-through text-[#4A5A50]'
                            : 'text-[#18211C] font-medium'
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right column: Office Locations + Practical Tip + CTA */}
        <div className="space-y-4 lg:space-y-6 lg:col-span-5">
          <div className="bg-white rounded-2xl p-5 lg:p-6 border border-[#E5EBE7] shadow-card space-y-3">
            <h2 className="font-display font-bold text-[15.5px] lg:text-[17px] text-[#18211C]">
              {t.topicDetail.officesTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {topic.offices.map((office) => (
                <div
                  key={office.name}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7]"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#E6F4EC] text-[#145A32] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" strokeWidth={2.1} />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-[13px] font-bold text-[#18211C] leading-snug">
                      {office.name}
                    </p>
                    <p className="text-[12px] text-[#4A5A50] leading-snug">
                      {office.address}
                    </p>
                    <p className="text-[11px] font-semibold text-[#145A32] pt-0.5">
                      {office.hours}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] p-4 lg:p-5 flex items-start gap-3">
            <Lightbulb
              className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
              strokeWidth={2.2}
            />
            <p className="text-[12.5px] lg:text-[13px] text-[#18211C] leading-relaxed">
              <strong className="text-[#145A32]">
                {t.topicDetail.tipLabel}:
              </strong>{' '}
              {topic.tip}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAskNavigator(topic.prompt)}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[14.5px] shadow-md shadow-[#145A32]/15 inline-flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.topicDetail.askCta(topic.title)}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

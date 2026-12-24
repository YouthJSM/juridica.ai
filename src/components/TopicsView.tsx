import { ChevronRight } from 'lucide-react';
import type { TopicId, TranslationPack } from '../types';
import { TopicIcon } from './TopicIcon';

interface TopicsViewProps {
  t: TranslationPack;
  checkedItems: Record<string, boolean>;
  onSelectTopic: (id: TopicId) => void;
}

export function TopicsView({
  t,
  checkedItems,
  onSelectTopic,
}: TopicsViewProps) {
  return (
    <div className="view-enter max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-5 lg:pt-10 pb-10 lg:pb-16 space-y-5 lg:space-y-8">
      <div className="max-w-2xl">
        <p className="text-[10.5px] lg:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#145A32]">
          {t.topicsView.eyebrow}
        </p>
        <h1 className="font-display font-extrabold text-[23px] sm:text-[28px] lg:text-[32px] text-[#18211C] tracking-tight mt-0.5">
          {t.topicsView.title}
        </h1>
        <p className="text-[13px] sm:text-[15px] text-[#4A5A50] leading-relaxed mt-1.5">
          {t.topicsView.subtitle}
        </p>
      </div>

      {/* 2 columns on mobile, 3 columns on desktop (lg:) */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
        {t.topics.map((topic) => {
          const total = topic.checklist.length;
          const done = topic.checklist.filter(
            (_, idx) => !!checkedItems[`${topic.id}_${idx}`]
          ).length;

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.id)}
              className="text-left bg-white rounded-2xl p-3.5 sm:p-5 lg:p-6 border border-[#E5EBE7] hover:border-[#145A32]/45 shadow-card transition active:scale-[0.98] flex flex-col justify-between gap-3 lg:gap-4 cursor-pointer"
            >
              <div className="space-y-2.5 lg:space-y-3">
                <div className="flex items-start justify-between gap-1">
                  <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center shrink-0">
                    <TopicIcon id={topic.id} className="w-5 h-5" />
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-[#4A5A50] mt-1 shrink-0"
                    strokeWidth={2.2}
                  />
                </div>
                <h2 className="font-display font-bold text-[13.5px] sm:text-[15.5px] lg:text-[17px] text-[#18211C] leading-snug">
                  {topic.title}
                </h2>
                <p className="text-[11.5px] sm:text-[13px] text-[#4A5A50] leading-relaxed">
                  {topic.shortDesc}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E5EBE7]">
                <span
                  className={`inline-block text-[10.5px] lg:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    done === total && total > 0
                      ? 'bg-[#145A32] text-white'
                      : 'bg-[#E6F4EC] text-[#145A32]'
                  }`}
                >
                  {t.topicsView.itemsCountLabel(done, total)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

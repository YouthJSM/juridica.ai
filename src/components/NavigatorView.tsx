import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Lightbulb,
  MapPin,
  Scale,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getKnowledgeById } from '../data/chatKnowledge';
import { KNOWLEDGE_LAST_UPDATED } from '../data/knowledgeMeta';
import type { ChatMessage, Language, TopicId, TranslationPack } from '../types';

interface NavigatorViewProps {
  lang: Language;
  t: TranslationPack;
  messages: ChatMessage[];
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  onOpenTopic: (topicId: TopicId) => void;
}

export function NavigatorView({
  lang,
  t,
  messages,
  isTyping,
  onSendMessage,
  onClearChat,
  onOpenTopic,
}: NavigatorViewProps) {
  const [input, setInput] = useState('');
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInput('');
  };

  return (
    <div className="view-enter flex flex-col h-full w-full bg-[#F8FAF9]">
      {/* High-contrast Dark Pine (#0D3B22) Chat Header */}
      <div className="shrink-0 w-full bg-[#0D3B22] text-white">
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-3 flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-white/14 border border-white/20 flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4 text-[#D8F3E3]" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-[14px] sm:text-[15px] text-white leading-tight truncate">
                {t.navigator.headerTitle}
              </h1>
              <div className="flex items-center flex-wrap gap-x-2.5 gap-y-0.5 mt-0.5">
                <p className="text-[11px] text-[#D8F3E3] flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7] pulse-dot shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.navigator.headerStatus}</span>
                </p>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/14 border border-white/15 text-[#E6F4EC] text-[10px] font-semibold">
                  <CalendarCheck
                    className="w-2.5 h-2.5 text-[#6EE7B7]"
                    strokeWidth={2.4}
                  />
                  <span>
                    {t.navigator.knowledgeUpdatedPrefix}:{' '}
                    {KNOWLEDGE_LAST_UPDATED[lang]}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClearChat}
            aria-label={t.aria.clearChat}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-[11.5px] font-semibold transition active:scale-95 shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{t.navigator.clearLabel}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Message Thread */}
      <div className="flex-1 overflow-y-auto scroll-area w-full">
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-5 space-y-4">
          {/* Brief general-guidance banner inside the chat */}
          <div className="rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] px-3 py-2 flex items-start gap-2 text-[11px] sm:text-[11.5px] text-[#4A5A50]">
            <ShieldAlert
              className="w-3.5 h-3.5 text-[#A8383F] shrink-0 mt-0.5"
              strokeWidth={2.1}
            />
            <span className="leading-snug">{t.navigator.bannerNote}</span>
          </div>

          {messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex flex-col items-end gap-1">
                  <div className="max-w-[84%] sm:max-w-[75%] bg-[#145A32] text-white rounded-2xl rounded-br-sm px-4 py-2.5 text-[13.5px] sm:text-[14.5px] leading-relaxed shadow-xs">
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-[#4A5A50] px-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            }

            const kb = msg.isWelcome
              ? undefined
              : getKnowledgeById(msg.knowledgeId, msg.topicId);

            return (
              <div key={msg.id} className="flex flex-col items-start gap-1">
                <div className="max-w-[92%] sm:max-w-[86%] bg-white text-[#18211C] border border-[#E5EBE7] rounded-2xl rounded-bl-sm px-4 sm:px-5 py-3 sm:py-4 text-[13.5px] sm:text-[14.5px] leading-relaxed shadow-card space-y-3">
                  <p>
                    {msg.isWelcome
                      ? t.navigator.welcomeMessage
                      : kb
                      ? t.navigator.replyLead(kb.title[lang])
                      : msg.text}
                  </p>

                  {kb && (
                    <div className="space-y-2.5 pt-2.5 border-t border-[#E5EBE7]">
                      <p className="text-[12.5px] sm:text-[13px] text-[#4A5A50] leading-relaxed">
                        {kb.summary[lang]}
                      </p>

                      {/* Location & Cost/Timeline */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl p-2.5 flex items-start gap-2">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#145A32] shrink-0 mt-0.5"
                            strokeWidth={2.2}
                          />
                          <div className="text-[12px] leading-snug min-w-0">
                            <span className="font-bold text-[#145A32] block text-[10.5px] uppercase tracking-wider">
                              {t.navigator.labelLocation}
                            </span>
                            <span className="text-[#18211C] font-medium block">
                              {kb.location[lang]}
                            </span>
                          </div>
                        </div>

                        <div className="bg-[#E6F4EC] border border-[#CFE5D8] rounded-xl p-2.5 flex items-start gap-2">
                          <Clock
                            className="w-3.5 h-3.5 text-[#145A32] shrink-0 mt-0.5"
                            strokeWidth={2.2}
                          />
                          <div className="text-[12px] leading-snug min-w-0">
                            <span className="font-bold text-[#145A32] block text-[10.5px] uppercase tracking-wider">
                              {t.navigator.labelCostTime}
                            </span>
                            <span className="text-[#18211C] font-medium block">
                              {kb.costAndTimeline[lang]}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Required Documents */}
                      <div>
                        <p className="font-bold text-[#145A32] text-[10.5px] uppercase tracking-wider mb-1.5">
                          {t.navigator.labelDocs}
                        </p>
                        <ul className="space-y-1.5">
                          {kb.docs[lang].map((doc) => (
                            <li
                              key={doc}
                              className="flex items-start gap-2 text-[12px] sm:text-[13px] text-[#18211C] leading-snug"
                            >
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#145A32] shrink-0 mt-0.5"
                                strokeWidth={2.2}
                              />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tip */}
                      <div className="bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl p-2.5 flex items-start gap-2 text-[12px] text-[#18211C]">
                        <Lightbulb
                          className="w-3.5 h-3.5 text-[#145A32] shrink-0 mt-0.5"
                          strokeWidth={2.2}
                        />
                        <span className="leading-snug">
                          <strong className="text-[#145A32]">
                            {t.navigator.labelNextStep}:
                          </strong>{' '}
                          {kb.stepsHint[lang]}
                        </span>
                      </div>

                      {/* Open Guide Link + Disclaimer */}
                      <button
                        type="button"
                        onClick={() => onOpenTopic(kb.topicId)}
                        className="text-[12px] sm:text-[13px] font-bold text-[#145A32] underline underline-offset-2 hover:text-[#0D3B22] cursor-pointer"
                      >
                        {t.navigator.viewChecklistCta} →
                      </button>

                      <div className="flex items-start gap-1.5 pt-2 border-t border-[#E5EBE7] text-[10.5px] sm:text-[11px] text-[#A8383F] leading-snug">
                        <ShieldAlert
                          className="w-3 h-3 shrink-0 mt-0.5"
                          strokeWidth={2.2}
                        />
                        <span>{t.navigator.labelDisclaimer}</span>
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-[#4A5A50] px-1">
                  {msg.timestamp}
                </span>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#E5EBE7] rounded-2xl rounded-bl-sm px-4 py-3 shadow-card flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#145A32] typing-dot" />
                <span className="w-2 h-2 rounded-full bg-[#145A32] typing-dot" />
                <span className="w-2 h-2 rounded-full bg-[#145A32] typing-dot" />
              </div>
            </div>
          )}
          <div ref={scrollEndRef} />
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="shrink-0 w-full bg-white border-t border-[#E5EBE7]">
        <div className="max-w-3xl mx-auto w-full px-3 sm:px-6 pt-2.5 pb-2">
          <div className="flex sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible h-scroll pb-0.5">
            {t.navigator.quickPrompts.map((prompt) => (
              <button
                key={prompt.label}
                type="button"
                disabled={isTyping}
                onClick={() => onSendMessage(prompt.query)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-[#E6F4EC] hover:bg-[#d5ecdf] text-[#145A32] border border-[#CFE5D8] text-[11.5px] sm:text-[12px] font-semibold transition active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Message Composer */}
      <div className="shrink-0 w-full bg-white">
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto w-full px-3 sm:px-6 pb-3 sm:pb-4 pt-1 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.navigator.inputPlaceholder}
            aria-label={t.navigator.inputPlaceholder}
            className="flex-1 min-w-0 px-4 py-2.5 sm:py-3 rounded-full bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] sm:text-[14px] text-[#18211C] placeholder:text-[#63746A] outline-none transition"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label={t.aria.sendMessage}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#145A32] hover:bg-[#0F4A28] disabled:bg-[#9BB8A7] text-white flex items-center justify-center shrink-0 transition active:scale-95 cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </form>
      </div>
    </div>
  );
}

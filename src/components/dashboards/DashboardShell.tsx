import { ArrowRight, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export interface DashboardCardSpec {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  actionLabel?: string;
  onAction?: () => void;
  muted?: boolean;
}

interface DashboardShellProps {
  workspaceLabel: string;
  heading: string;
  subtitle: string;
  statusBadge?: ReactNode;
  banner?: ReactNode;
  cards: DashboardCardSpec[];
  footerSection?: ReactNode;
}

export function DashboardShell({
  workspaceLabel,
  heading,
  subtitle,
  statusBadge,
  banner,
  cards,
  footerSection,
}: DashboardShellProps) {
  return (
    <div className="view-enter pb-12 space-y-6">
      {/* Dark Pine Workspace Banner */}
      <div className="w-full bg-[#0D3B22] text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-7 lg:pt-10 pb-8 lg:pb-10 space-y-2.5">
          <div className="flex items-center flex-wrap gap-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/14 border border-white/20 text-[#D8F3E3] text-[10.5px] font-bold uppercase tracking-[0.07em]">
              {workspaceLabel}
            </span>
            {statusBadge}
          </div>
          <h1 className="font-display font-extrabold text-[25px] sm:text-[32px] lg:text-[36px] text-white leading-tight tracking-tight">
            {heading}
          </h1>
          <p className="text-[14px] sm:text-[15.5px] text-[#E6F4EC] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        {banner}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className="bg-white rounded-2xl p-5 border border-[#E5EBE7] shadow-card flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        card.muted
                          ? 'bg-[#F8FAF9] border border-[#E5EBE7] text-[#4A5A50]'
                          : 'bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32]'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    {card.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F8FAF9] border border-[#E5EBE7] text-[#4A5A50] text-[10px] font-bold uppercase tracking-wider">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-[16px] text-[#18211C] leading-snug">
                      {card.title}
                    </h2>
                    <p className="text-[12.5px] text-[#4A5A50] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {card.actionLabel && card.onAction && (
                  <button
                    type="button"
                    onClick={card.onAction}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#145A32] hover:text-[#0D3B22] pt-2 border-t border-[#E5EBE7] cursor-pointer text-left"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                  </button>
                )}
              </article>
            );
          })}
        </div>

        {footerSection}
      </div>
    </div>
  );
}

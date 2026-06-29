'use client';

import { Bookmark, Clock, ExternalLink } from 'lucide-react';
import { LearningContentItem } from '@/lib/learning/learningTypes';

interface LearningContentCardProps {
  item: LearningContentItem;
  isSaved: boolean;
  onToggleSave: () => void;
}

const contentTypeConfig: Record<
  string,
  { label: string; bgColor: string; textColor: string }
> = {
  article: {
    label: 'Article',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
  },
  audio: {
    label: 'Audio',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-700',
  },
  video: {
    label: 'Video',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-700',
  },
  recipe: {
    label: 'Recipe',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700',
  },
  source_sheet: {
    label: 'Source Sheet',
    bgColor: 'bg-teal-100',
    textColor: 'text-teal-700',
  },
  halacha_q_and_a: {
    label: 'Halacha Q&A',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-700',
  },
  printable: {
    label: 'Printable',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
  },
};

function getActionLabel(contentType: string): string {
  switch (contentType) {
    case 'audio':
      return 'Listen';
    case 'video':
      return 'Watch';
    case 'recipe':
      return 'View Recipe';
    case 'article':
    case 'source_sheet':
    case 'halacha_q_and_a':
    case 'printable':
    default:
      return 'Read';
  }
}

export default function LearningContentCard({
  item,
  isSaved,
  onToggleSave,
}: LearningContentCardProps) {
  const typeConfig =
    contentTypeConfig[item.contentType] ?? {
      label: item.contentType,
      bgColor: 'bg-stone-100',
      textColor: 'text-stone-600',
    };

  const actionLabel = getActionLabel(item.contentType);

  const handleAction = () => {
    if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  return (
    <div
      className={`bg-[#FDFAF5] rounded-2xl shadow-sm border border-[#E8DFC8] p-5 flex flex-col gap-3 transition-shadow hover:shadow-md ${
        item.isFeatured ? 'border-l-4 border-l-[#C9A84C]' : ''
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeConfig.bgColor} ${typeConfig.textColor}`}
          >
            {typeConfig.label}
          </span>
          {item.estimatedMinutes && (
            <span className="flex items-center gap-1 text-xs text-[#7A6E5F]">
              <Clock size={12} />
              {item.estimatedMinutes} min
            </span>
          )}
        </div>

        {/* Save / bookmark button */}
        <button
          onClick={onToggleSave}
          aria-label={isSaved ? 'Remove from saved' : 'Save for later'}
          className="flex-shrink-0 p-1 rounded-lg hover:bg-[#F0E8D4] transition-colors"
        >
          <Bookmark
            size={18}
            className={
              isSaved
                ? 'fill-[#C9A84C] text-[#C9A84C]'
                : 'text-[#B0A090] hover:text-[#C9A84C]'
            }
          />
        </button>
      </div>

      {/* Title */}
      <h3 className="text-[#2C2C2C] font-semibold text-base leading-snug">
        {item.title}
      </h3>

      {/* Source name */}
      {item.sourceName && (
        <p className="text-xs text-[#9A8A78] font-medium uppercase tracking-wide">
          {item.sourceName}
        </p>
      )}

      {/* Description */}
      {item.description && (
        <p className="text-sm text-[#4A4035] leading-relaxed line-clamp-3">
          {item.description}
        </p>
      )}

      {/* Action button */}
      <div className="mt-auto pt-1 flex items-center justify-between gap-2">
        <button
          onClick={handleAction}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C9A84C] hover:text-[#A8893E] transition-colors"
        >
          {actionLabel} at {item.sourceName}
          <ExternalLink size={13} />
        </button>
      </div>
      <p className="text-[10px] text-[#B0A090] italic">
        Opens the source site — search for the topic once there.
      </p>
    </div>
  );
}

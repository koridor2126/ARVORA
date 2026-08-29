import React from "react";
import { BookOpen, LucideIcon } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon: Icon = BookOpen,
  actionText,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white border border-[#E7EAF0] rounded-2xl my-4">
      <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] text-[#1557D6] flex items-center justify-center mb-3 shadow-2xs">
        <Icon className="w-7 h-7" />
      </div>
      <h4 className="text-sm font-bold text-[#172033] mb-1">{title}</h4>
      <p className="text-xs text-[#667085] max-w-sm leading-relaxed mb-4">
        {description}
      </p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-all"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

import { suggestedPrompts } from "@/lib/data";

interface SuggestedChipsProps {
  onSelect: (text: string) => void;
  loading: boolean;
}

export function SuggestedChips({ onSelect, loading }: SuggestedChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestedPrompts.map((prompt, i) => (
        <button
          key={i}
          onClick={() => onSelect(prompt)}
          disabled={loading}
          className="text-xs bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 px-3 py-1.5 rounded-full border border-slate-600/50 transition-colors"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}

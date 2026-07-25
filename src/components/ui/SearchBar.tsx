import React from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'టెంప్లేట్లు, హిస్టరీ వెతకండి...',
  className,
}) => {
  return (
    <div className={cn('relative flex items-center w-full', className)}>
      <Search className="w-4 h-4 absolute left-3.5 text-slate-400 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-100/90 border border-slate-200 hover:border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-2xl pl-10 pr-10 py-2 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200"
      />
      {value ? (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 text-slate-400 hover:text-slate-700 p-1 rounded-md"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : (
        <div className="absolute right-3 text-[10px] text-slate-500 bg-slate-200 border border-slate-300 px-1.5 py-0.5 rounded font-mono hidden sm:block">
          Ctrl K
        </div>
      )}
    </div>
  );
};

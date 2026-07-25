import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface DropdownProps<T extends string = string> {
  label?: string;
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  disabled?: boolean;
}

export function Dropdown<T extends string = string>({
  label,
  options,
  value,
  onChange,
  className,
  disabled = false,
}: DropdownProps<T>) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          disabled={disabled}
          className={cn(
            'w-full appearance-none bg-[#09090B] border border-[#27272A] rounded-xl px-4 py-2.5 text-sm text-white pr-10',
            'focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-all duration-200 cursor-pointer disabled:opacity-50',
            className
          )}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#111827] text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#9CA3AF]">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

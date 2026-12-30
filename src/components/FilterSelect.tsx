import React from 'react';
import type { FilterOption } from '../types';

interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  className?: string;
  ariaLabel?: string;
}

/** 数据驱动的筛选下拉：选项与命中条数均由数据推导，统一渲染格式 */
export const FilterSelect: React.FC<FilterSelectProps> = ({ value, onChange, options, className, ariaLabel }) => (
  <select
    aria-label={ariaLabel}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={
      className ??
      'bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-cyan-400'
    }
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label} ({option.count})
      </option>
    ))}
  </select>
);

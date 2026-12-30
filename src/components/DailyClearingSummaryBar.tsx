import React from 'react';
import type { DailyClearingSummary } from '../types';

interface DailyClearingSummaryBarProps {
  summary: DailyClearingSummary;
  totalCount: number;
}

/** 日清分筛选后汇总条：合计、整体执行度与执行度分档分布随筛选联动 */
export const DailyClearingSummaryBar: React.FC<DailyClearingSummaryBarProps> = ({ summary, totalCount }) => {
  const entries: { label: string; value: string; className: string }[] = [
    { label: '筛选后记录', value: `${summary.count} / ${totalCount} 条`, className: 'text-cyan-300' },
    { label: '参与交易', value: `${summary.trades} 次`, className: 'text-slate-100' },
    { label: '总出清量', value: `${summary.clearingPower} kW`, className: 'text-slate-100' },
    { label: '总执行量', value: `${summary.execPower} kW`, className: 'text-amber-300' },
    { label: '整体执行度', value: summary.overallRate, className: 'text-indigo-300' },
    { label: '总交易收益', value: `${summary.revenue} 元`, className: 'text-emerald-300' },
    { label: '达标', value: `${summary.excellentCount} 条`, className: 'text-emerald-300' },
    { label: '关注', value: `${summary.watchCount} 条`, className: 'text-cyan-300' },
    {
      label: '偏低',
      value: `${summary.lowCount} 条`,
      className: summary.lowCount > 0 ? 'text-amber-300' : 'text-slate-200',
    },
    { label: '涉及用户类型', value: `${summary.typeCount} 类`, className: 'text-slate-100' },
    { label: '最近执行开始', value: summary.latestStartTime ?? '无', className: 'text-slate-100' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800 pt-4 text-[11px] font-mono text-slate-300">
      <span className="text-slate-400 font-sans font-medium">筛选合计</span>
      {entries.map((entry) => (
        <span key={entry.label} className="flex items-center gap-1.5">
          <span className="text-slate-400">{entry.label}</span>
          <strong className={entry.className}>{entry.value}</strong>
        </span>
      ))}
    </div>
  );
};

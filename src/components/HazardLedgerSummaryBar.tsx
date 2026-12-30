import React from 'react';
import type { HazardLedgerSummary } from '../types';

interface HazardLedgerSummaryBarProps {
  summary: HazardLedgerSummary;
}

/** 隐患台账筛选后汇总条：条数、各级/各状态分布、闭环率与未闭环最近期限随筛选联动 */
export const HazardLedgerSummaryBar: React.FC<HazardLedgerSummaryBarProps> = ({ summary }) => {
  const entries: { label: string; value: string; className: string }[] = [
    { label: '筛选后隐患', value: `${summary.filteredCount} / ${summary.totalCount} 条`, className: 'text-cyan-300' },
    { label: '重大隐患', value: `${summary.majorCount} 条`, className: 'text-red-300' },
    { label: '较大隐患', value: `${summary.largerCount} 条`, className: 'text-amber-300' },
    { label: '一般隐患', value: `${summary.generalCount} 条`, className: 'text-yellow-300' },
    { label: '待整改', value: `${summary.pendingCount} 条`, className: 'text-slate-200' },
    { label: '整改中', value: `${summary.rectifyingCount} 条`, className: 'text-blue-300' },
    { label: '复查验收', value: `${summary.reviewingCount} 条`, className: 'text-purple-300' },
    { label: '已闭环', value: `${summary.closedCount} 条（${summary.closedRate}%）`, className: 'text-emerald-300' },
    { label: '涉及变电站', value: `${summary.stationCount} 座`, className: 'text-slate-200' },
    {
      label: '未闭环最近期限',
      value: summary.nearestOpenDeadline ?? '无',
      className: summary.nearestOpenDeadline ? 'text-amber-300' : 'text-emerald-300',
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 bg-slate-900/90 border border-slate-800 px-4 py-3 rounded-2xl text-xs">
      {entries.map((entry) => (
        <span key={entry.label} className="flex items-center gap-1.5">
          <span className="text-slate-400">{entry.label}</span>
          <span className={`font-bold ${entry.className}`}>{entry.value}</span>
        </span>
      ))}
    </div>
  );
};

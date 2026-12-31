import React from 'react';
import type { InverterFilterSummary } from '../types';

interface GenerationInverterSummaryBarProps {
  summary: InverterFilterSummary;
}

/** 筛选后逆变器汇总条：台数、异常、实时功率合计、平均负载率与分档计数随筛选联动 */
export const GenerationInverterSummaryBar: React.FC<GenerationInverterSummaryBarProps> = ({ summary }) => (
  <div className="flex flex-wrap items-center gap-2 text-[11px]">
    <span className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300">
      筛选 <strong className="text-white">{summary.count}</strong> 台 · 异常{' '}
      <strong className="text-rose-300">{summary.abnormal}</strong> 台
    </span>
    <span className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300">
      实时功率合计 <strong className="text-amber-300">{summary.activePower} kW</strong>
    </span>
    <span className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300">
      平均负载率 <strong className="text-cyan-300">{summary.avgLoadRate.toFixed(1)}%</strong>
    </span>
    <span className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300">
      降额运行 <strong className="text-amber-300">{summary.deratedCount}</strong> 台 · 无出力{' '}
      <strong className="text-rose-300">{summary.stoppedCount}</strong> 台
    </span>
  </div>
);

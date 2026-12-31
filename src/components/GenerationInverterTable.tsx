import React from 'react';
import { inverterLoadRate, inverterLoadTier } from '../data/generationMonitoring';
import type { GenerationInverter, InverterLoadTier } from '../types';

interface GenerationInverterTableProps {
  title: string;
  badge: string;
  badgeClassName: string;
  titleClassName: string;
  inverters: GenerationInverter[];
}

/** 负载率分档徽章样式：正常出力绿、降额运行黄、无出力红 */
const TIER_BADGE_CLASS: Record<InverterLoadTier, string> = {
  正常出力: 'bg-emerald-950 text-emerald-300 border border-emerald-800',
  降额运行: 'bg-amber-950 text-amber-300 border border-amber-800',
  无出力: 'bg-rose-950 text-rose-300 border border-rose-800'
};

/** 发电监测页逆变器组表格：含由实时/额定功率推导的负载率与分档，空结果给出提示行 */
export const GenerationInverterTable: React.FC<GenerationInverterTableProps> = ({
  title,
  badge,
  badgeClassName,
  titleClassName,
  inverters
}) => (
  <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
    <div className={`bg-slate-900 px-4 py-2.5 border-b border-slate-800 text-xs font-bold flex items-center justify-between ${titleClassName}`}>
      <span>{title} ({inverters.length} 台)</span>
      <span className={`text-[10px] px-2 py-0.5 rounded ${badgeClassName}`}>{badge}</span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-center text-xs">
        <thead>
          <tr className="bg-slate-900/60 text-slate-400 border-b border-slate-800 text-[11px]">
            <th className="p-2.5">状态</th>
            <th className="p-2.5">逆变器SN</th>
            <th className="p-2.5">逆变器名称</th>
            <th className="p-2.5">额定功率</th>
            <th className="p-2.5">实时功率</th>
            <th className="p-2.5">负载率</th>
            <th className="p-2.5">当日发电量</th>
            <th className="p-2.5">累计发电量</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {inverters.length === 0 && (
            <tr>
              <td colSpan={8} className="p-4 text-slate-500">当前筛选下暂无逆变器</td>
            </tr>
          )}
          {inverters.map((inv, idx) => {
            const tier = inverterLoadTier(inv);
            return (
              <tr key={`${inv.sn}-${idx}`} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] ${inv.status === '异常' ? 'bg-rose-950 text-rose-300 border border-rose-800 animate-pulse' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'}`}>
                    {inv.status}
                  </span>
                </td>
                <td className="p-2.5 font-mono text-cyan-300">{inv.sn}</td>
                <td className="p-2.5 font-mono text-slate-300">{inv.name}</td>
                <td className="p-2.5 font-mono text-slate-300">{inv.rated}</td>
                <td className="p-2.5 font-mono text-amber-300 font-bold">{inv.active}</td>
                <td className="p-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] ${TIER_BADGE_CLASS[tier]}`}>
                    {inverterLoadRate(inv).toFixed(1)}% · {tier}
                  </span>
                </td>
                <td className="p-2.5 font-mono text-slate-200">{inv.daily}</td>
                <td className="p-2.5 font-mono text-emerald-300">{inv.total}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

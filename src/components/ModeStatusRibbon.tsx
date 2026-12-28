import React from 'react';
import { PerspectiveMode } from '../types';
import { SHELL_STATUS_METRICS, findPerspectiveOption } from '../data/appShell';

interface ModeStatusRibbonProps {
  perspectiveMode: PerspectiveMode;
  pagePath: string;
  systemDateTime: string;
}

/** 顶栏下方状态条：当前视角、当前页面路径、系统时间与实时指标，文案与指标由外壳配置推导 */
export const ModeStatusRibbon: React.FC<ModeStatusRibbonProps> = ({
  perspectiveMode,
  pagePath,
  systemDateTime,
}) => {
  const perspective = findPerspectiveOption(perspectiveMode);
  const isGrid = perspectiveMode === 'grid';

  return (
    <div className="bg-slate-900/80 border-b border-slate-800 px-6 py-2 flex items-center justify-between text-xs text-slate-400">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${isGrid ? 'bg-cyan-400 animate-pulse' : 'bg-amber-400 animate-pulse'}`}
          ></span>
          <span>
            当前视角:{' '}
            <strong className={isGrid ? 'text-cyan-300' : 'text-amber-300'}>
              {perspective.ribbonLabel}
            </strong>
          </span>
        </span>
        <span className="hidden md:inline text-slate-600">|</span>
        <span className="hidden md:inline">
          当前页面: <strong className="text-slate-200">{pagePath}</strong>
        </span>
        <span className="hidden md:inline text-slate-600">|</span>
        <span className="hidden md:inline">
          系统时间: <strong className="font-mono text-slate-200">{systemDateTime}</strong>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {SHELL_STATUS_METRICS.map((metric) => (
          <span
            key={metric.label}
            className={`${metric.className} px-2.5 py-0.5 rounded border text-[11px]`}
          >
            {metric.label}: {metric.value}
          </span>
        ))}
      </div>
    </div>
  );
};

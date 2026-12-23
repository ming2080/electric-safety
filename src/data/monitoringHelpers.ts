import type { MonitoringAxisScale } from '../types';

/**
 * 由数据推导图表纵轴刻度：上限向上取整到 step 的整数倍，
 * 刻度自上限等距降到 0，数据峰值变化时纵轴自动跟随、不再写死。
 */
export function monitoringAxisScale(values: number[], step: number): MonitoringAxisScale {
  const peak = values.length ? Math.max(...values) : 0;
  const max = Math.max(step, Math.ceil(peak / step) * step);
  const ticks: number[] = [];
  for (let v = max; v >= 0; v -= step) ticks.push(v);
  return { max, ticks };
}

/** 关键字是否命中任一字段（不区分大小写，空关键字视为不限） */
export function matchesKeyword(values: string[], keyword: string): boolean {
  const q = keyword.trim().toLowerCase();
  return !q || values.some((v) => v.toLowerCase().includes(q));
}

import {
  DashboardRegion,
  DashboardRegionOperation,
  DashboardTopLedData
} from '../types';

/** 首页地图月份切换选项：1–12 月 */
export const DASHBOARD_MONTH_OPTIONS: string[] = Array.from(
  { length: 12 },
  (_, index) => `${index + 1}月`
);

/**
 * 首页全省负荷三项基准：可调 / 响应 / 剩余可调的基准值与每月增量，
 * 展示值 = 基准值 + 所选月份 × 每月增量，单位 mW。
 */
export const DASHBOARD_TOP_LED_BASE = {
  adjustable: { base: 6200, monthlyStep: 105.4 },
  response: { base: 3100, monthlyStep: 85.2 },
  remaining: { base: 2700, monthlyStep: 58.1 },
} as const;

/** 首页全省负荷三项：由基准值与每月增量随所选月份实时推导 */
export function buildTopLedData(monthNum: number): DashboardTopLedData {
  const derive = (item: { base: number; monthlyStep: number }) =>
    (item.base + monthNum * item.monthlyStep).toFixed(2);
  return {
    adjustable: derive(DASHBOARD_TOP_LED_BASE.adjustable),
    response: derive(DASHBOARD_TOP_LED_BASE.response),
    remaining: derive(DASHBOARD_TOP_LED_BASE.remaining),
  };
}

/**
 * 首页选中区域运营概况：负荷三项 = 全省值 × 区域负荷占比，
 * 新增隐患 = 区域隐患总数 × 新增隐患率（四舍五入），
 * 电厂数、隐患总数与风险状态直接取区域数据，随区域与月份实时联动。
 */
export function buildRegionOperation(
  region: DashboardRegion,
  monthNum: number
): DashboardRegionOperation {
  const province = buildTopLedData(monthNum);
  const scale = (value: string) =>
    (Number(value) * region.loadShare).toFixed(2);
  return {
    load: {
      adjustable: scale(province.adjustable),
      response: scale(province.response),
      remaining: scale(province.remaining),
    },
    plantCount: region.plantCount,
    hazards: region.hazards,
    newHazards: Math.round(region.hazards * region.newHazardRate),
    risk: region.risk,
    status: region.status,
  };
}

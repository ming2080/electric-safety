import {
  DashboardMarketOverviewPoint,
  DashboardSettlementMonth
} from '../types';

/** 首页电力市场概况分时曲线：发布、出清与执行电量，按时间升序排列 */
export const DASHBOARD_MARKET_OVERVIEW: DashboardMarketOverviewPoint[] = [
  { time: '00:00', publish: 439.32, clearing: 239.32, execute: 339.32 },
  { time: '04:00', publish: 412.50, clearing: 260.10, execute: 350.20 },
  { time: '08:00', publish: 458.80, clearing: 345.40, execute: 382.90 },
  { time: '12:00', publish: 472.10, clearing: 395.60, execute: 415.40 },
  { time: '16:00', publish: 430.40, clearing: 310.00, execute: 365.10 },
  { time: '20:00', publish: 455.20, clearing: 320.80, execute: 390.60 },
];

/** 首页交易结算概况月度结算：结算电量与结算电费，按月份升序排列 */
export const DASHBOARD_SETTLEMENT_MONTHS: DashboardSettlementMonth[] = [
  { month: '1月', energy: 620.4, fee: 215.2 },
  { month: '2月', energy: 580.1, fee: 201.8 },
  { month: '3月', energy: 710.8, fee: 248.5 },
  { month: '4月', energy: 830.2, fee: 290.4 },
  { month: '5月', energy: 920.6, fee: 320.1 },
  { month: '6月', energy: 890.3, fee: 310.7 },
  { month: '7月', energy: 1050.5, fee: 368.2 },
  { month: '8月', energy: 1120.9, fee: 390.6 },
  { month: '9月', energy: 989.1, fee: 345.3 },
  { month: '10月', energy: 1040.8, fee: 362.5 },
];

/** 首页电力市场概况汇总：发布、出清与执行总量及出清率，随分时数据实时汇总 */
export function summarizeMarketOverview(points: DashboardMarketOverviewPoint[]): {
  totalPublish: number;
  totalClearing: number;
  totalExecute: number;
  clearingRate: number;
} {
  const totalPublish = points.reduce((sum, item) => sum + item.publish, 0);
  const totalClearing = points.reduce((sum, item) => sum + item.clearing, 0);
  const totalExecute = points.reduce((sum, item) => sum + item.execute, 0);
  const clearingRate = totalPublish > 0 ? (totalClearing / totalPublish) * 100 : 0;
  return { totalPublish, totalClearing, totalExecute, clearingRate };
}

/** 首页交易结算概况汇总：年度累计结算电量与结算电费，随月度数据实时汇总 */
export function summarizeSettlement(months: DashboardSettlementMonth[]): {
  totalEnergy: number;
  totalFee: number;
} {
  return {
    totalEnergy: months.reduce((sum, item) => sum + item.energy, 0),
    totalFee: months.reduce((sum, item) => sum + item.fee, 0),
  };
}

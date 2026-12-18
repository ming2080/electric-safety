import {
  DashboardVppConsumptionResponsePoint,
  DashboardVppGenerationResponsePoint
} from '../types';

/** 首页虚拟电厂响应情况（发电型）：早高峰时段可调/响应出力，单位 kW，按时间升序排列 */
export const DASHBOARD_VPP_GENERATION_RESPONSE: DashboardVppGenerationResponsePoint[] = [
  { time: '06:00', adj: 420, resp: 310 },
  { time: '06:30', adj: 480, resp: 380 },
  { time: '07:00', adj: 520, resp: 450 },
  { time: '07:30', adj: 490, resp: 410 },
  { time: '08:15', adj: 560, resp: 490 },
  { time: '08:45', adj: 530, resp: 460 },
];

/** 首页虚拟电厂响应情况（用电型）：早高峰时段可调/响应负荷与剩余容量，单位 kW，按时间升序排列 */
export const DASHBOARD_VPP_CONSUMPTION_RESPONSE: DashboardVppConsumptionResponsePoint[] = [
  { time: '06:00', load: 380, resp: 290, remain: 150 },
  { time: '06:30', load: 430, resp: 340, remain: 120 },
  { time: '07:00', load: 490, resp: 390, remain: 95 },
  { time: '07:30', load: 460, resp: 360, remain: 110 },
  { time: '08:15', load: 510, resp: 420, remain: 80 },
  { time: '08:45', load: 480, resp: 390, remain: 100 },
];

/** 首页虚拟电厂响应情况（发电型）纳入统计的电厂数 */
export const DASHBOARD_VPP_GENERATION_PLANT_COUNT = 3;

/** 首页虚拟电厂响应情况（用电型）纳入统计的用电大户数 */
export const DASHBOARD_VPP_CONSUMPTION_USER_COUNT = 10;

/** 响应柱图纵轴上限：由全部时序值向上取整到百位实时推导，不再写死 */
export function vppResponseChartMax(values: number[]): number {
  return Math.ceil(Math.max(...values) / 100) * 100;
}

/** 单时段响应率文案：响应量占可调量的比例，由两值实时推导 */
export function vppResponseRate(resp: number, adjustable: number): string {
  return `${((resp / adjustable) * 100).toFixed(1)}%`;
}

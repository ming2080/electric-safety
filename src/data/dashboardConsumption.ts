import {
  DashboardConsumptionLoadCurve,
  DashboardConsumptionLoadCurveMode,
  DashboardVppCityOverview
} from '../types';

/** 用电资源管理：各地市虚拟电厂概况，总数与本月新增数单位均为个 */
export const DASHBOARD_VPP_CITY_OVERVIEW: DashboardVppCityOverview[] = [
  { city: '西宁市', total: 30, newCount: 3 },
  { city: '海东市', total: 40, newCount: 3 },
  { city: '海西州', total: 50, newCount: 10 },
  { city: '海南州', total: 32, newCount: 5 },
  { city: '果洛州', total: 28, newCount: 2 },
  { city: '玉树州', total: 24, newCount: 1 },
];

/** 各地市虚拟电厂概况汇总：全省总数、本月新增合计及条形图比例基准，随数据实时汇总 */
export function summarizeVppCityOverview(cities: DashboardVppCityOverview[]): {
  totalCount: number;
  totalNewCount: number;
  maxTotal: number;
  maxNewCount: number;
} {
  return {
    totalCount: cities.reduce((sum, item) => sum + item.total, 0),
    totalNewCount: cities.reduce((sum, item) => sum + item.newCount, 0),
    maxTotal: Math.max(...cities.map(item => item.total), 1),
    maxNewCount: Math.max(...cities.map(item => item.newCount), 1),
  };
}

/** 用电资源管理：用电资源负荷曲线，按日为可调/响应负荷（kW），按月为电量（kWh），按年为电量（万kWh） */
export const DASHBOARD_CONSUMPTION_LOAD_CURVES: Record<DashboardConsumptionLoadCurveMode, DashboardConsumptionLoadCurve> = {
  day: {
    unit: 'kW',
    maxVal: 320,
    points: [
      { label: '00:00', adj: 110, resp: 52 },
      { label: '02:00', adj: 112, resp: 52 },
      { label: '04:00', adj: 128, resp: 64 },
      { label: '06:00', adj: 185, resp: 122 },
      { label: '08:00', adj: 245, resp: 198 },
      { label: '10:00', adj: 285, resp: 235 },
      { label: '12:00', adj: 225, resp: 178 },
      { label: '14:00', adj: 260, resp: 215 },
      { label: '16:00', adj: 218, resp: 175 },
      { label: '18:00', adj: 192, resp: 152 },
      { label: '20:00', adj: 168, resp: 128 },
      { label: '22:00', adj: 145, resp: 110 },
    ],
  },
  month: {
    unit: 'kWh',
    maxVal: 10000,
    points: [
      { label: '1月', adj: 3200, resp: 1800 },
      { label: '2月', adj: 3500, resp: 2100 },
      { label: '3月', adj: 4200, resp: 2800 },
      { label: '4月', adj: 5100, resp: 3600 },
      { label: '5月', adj: 6400, resp: 4800 },
      { label: '6月', adj: 7200, resp: 5500 },
      { label: '7月', adj: 8800, resp: 6400 },
      { label: '8月', adj: 8500, resp: 6200 },
      { label: '9月', adj: 7100, resp: 5100 },
      { label: '10月', adj: 6800, resp: 4900 },
    ],
  },
  year: {
    unit: '万kWh',
    maxVal: 150000,
    points: [
      { label: '2025年', adj: 112000, resp: 82000 },
      { label: '2026年', adj: 128000, resp: 96000 },
    ],
  },
};

/** 按所选粒度取用电资源负荷曲线数据 */
export function getConsumptionLoadCurve(mode: DashboardConsumptionLoadCurveMode): DashboardConsumptionLoadCurve {
  return DASHBOARD_CONSUMPTION_LOAD_CURVES[mode];
}

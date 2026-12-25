import {
  DashboardDetailChartMode,
  DashboardDetailChartPoint,
  DashboardGenerationResource,
  DashboardRegion,
  DashboardRegionBase
} from '../types';

/** 首页发电资源明细：装机容量、本月出力预测与实测出力，按序号升序排列 */
export const DASHBOARD_GENERATION_RESOURCES: DashboardGenerationResource[] = [
  { id: 1, code: '0942293992', name: '共和分布式光伏电站#1', capacity: 5145.56, predicted: 987.90, actual: 321.98 },
  { id: 2, code: '23823818911', name: '德令哈风电储能一体化', capacity: 4283.75, predicted: 432.09, actual: 123.98 },
  { id: 3, code: '9732992382', name: '柴达木光热发电示范基地', capacity: 3321.78, predicted: 332.10, actual: 123.09 },
  { id: 4, code: '2039293922', name: '青海湖畔分散式风电', capacity: 1589.09, predicted: 158.09, actual: 10.09 },
  { id: 5, code: '12198238291', name: '格尔木光伏产业园电站', capacity: 7198.90, predicted: 719.12, actual: 421.09 },
  { id: 6, code: '1129823828', name: '黄河上游梯级水电光伏', capacity: 2400.78, predicted: 243.09, actual: 123.09 },
  { id: 7, code: '3238298382', name: '大通河畔小型水电站群', capacity: 9145.56, predicted: 987.23, actual: 498.09 },
  { id: 8, code: '5458983832', name: '湟源县农光互补发电站', capacity: 2283.75, predicted: 284.09, actual: 98.12 },
  { id: 9, code: '6504595935', name: '同德县清洁能源汇集站', capacity: 2321.78, predicted: 212.09, actual: 56.09 },
  { id: 10, code: '0939293239', name: '兴海县光伏扶贫电站群', capacity: 3521.78, predicted: 352.09, actual: 178.09 },
  { id: 11, code: '0939293567', name: '贵南县风电综合示范区', capacity: 9293.98, predicted: 987.09, actual: 378.12 },
];

/** 首页发电资源明细汇总：记录数、总装机容量、出力预测与实测合计，随资源数据实时汇总 */
export function summarizeGenerationResources(resources: DashboardGenerationResource[]): {
  count: number;
  totalCapacity: number;
  totalPredicted: number;
  totalActual: number;
} {
  return {
    count: resources.length,
    totalCapacity: resources.reduce((sum, item) => sum + item.capacity, 0),
    totalPredicted: resources.reduce((sum, item) => sum + item.predicted, 0),
    totalActual: resources.reduce((sum, item) => sum + item.actual, 0),
  };
}

/** 首页区域隐患分布基准：隐患数为所选月份为 5 月时的基准值 */
export const DASHBOARD_REGION_BASES: DashboardRegionBase[] = [
  { name: '西宁市', baseHazards: 412, risk: '低风险', status: '正常', x: 45, y: 35, plantCount: 8, loadShare: 0.30, newHazardRate: 0.005 },
  { name: '海东市', baseHazards: 137, risk: '中风险', status: '预警', x: 62, y: 44, plantCount: 5, loadShare: 0.16, newHazardRate: 0.007 },
  { name: '海西州', baseHazards: 645, risk: '高风险', status: '严控', x: 28, y: 55, plantCount: 12, loadShare: 0.28, newHazardRate: 0.006 },
  { name: '海南州', baseHazards: 198, risk: '低风险', status: '正常', x: 52, y: 65, plantCount: 6, loadShare: 0.15, newHazardRate: 0.005 },
  { name: '果洛州', baseHazards: 142, risk: '低风险', status: '正常', x: 68, y: 78, plantCount: 4, loadShare: 0.11, newHazardRate: 0.004 },
];

/** 首页区域隐患分布：隐患数 = 基准值 +（所选月份 - 5）× 12，随所选月份实时推导 */
export function buildDynamicRegions(monthNum: number): DashboardRegion[] {
  return DASHBOARD_REGION_BASES.map((region) => ({
    name: region.name,
    hazards: region.baseHazards + (monthNum - 5) * 12,
    risk: region.risk,
    status: region.status,
    x: region.x,
    y: region.y,
    plantCount: region.plantCount,
    loadShare: region.loadShare,
    newHazardRate: region.newHazardRate,
  }));
}

/** 首页资源明细出力曲线：按日 / 按月 / 按年三种口径的相对出力序列 */
export const DASHBOARD_DETAIL_CHART_SERIES: Record<DashboardDetailChartMode, DashboardDetailChartPoint[]> = {
  day: [
    { time: '00:00', val: 55 }, { time: '02:00', val: 70 }, { time: '04:00', val: 68 },
    { time: '06:00', val: 112 }, { time: '08:00', val: 145 }, { time: '10:00', val: 130 },
    { time: '12:00', val: 125 }, { time: '14:00', val: 140 }, { time: '16:00', val: 135 },
    { time: '18:00', val: 120 }, { time: '20:00', val: 95 }, { time: '22:00', val: 75 }
  ],
  month: [
    { time: '1月', val: 80 }, { time: '2月', val: 75 }, { time: '3月', val: 88 },
    { time: '4月', val: 92 }, { time: '5月', val: 105 }, { time: '6月', val: 118 },
    { time: '7月', val: 125 }, { time: '8月', val: 130 }, { time: '9月', val: 122 },
    { time: '10月', val: 140 }
  ],
  year: [
    { time: '2025年', val: 1380 }, { time: '2026年', val: 1520 }
  ],
};

/** 首页资源明细出力曲线：按所选口径取对应的相对出力序列 */
export function getDashboardDetailChartData(mode: DashboardDetailChartMode): DashboardDetailChartPoint[] {
  return DASHBOARD_DETAIL_CHART_SERIES[mode];
}

/** 首页资源明细出力汇总：实测总出力 = 曲线各点相对值之和 × 2.1（与柱条悬停换算口径一致），单位 kW */
export function summarizeDetailChart(mode: DashboardDetailChartMode, points: DashboardDetailChartPoint[]): {
  periodLabel: string;
  totalKw: number;
} {
  const periodLabel = mode === 'day' ? '当日' : mode === 'month' ? '当月' : '年度';
  const totalKw = points.reduce((sum, item) => sum + item.val, 0) * 2.1;
  return { periodLabel, totalKw };
}

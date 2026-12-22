import {
  FilterOption,
  MarketClearing,
  MarketClearingSummary,
  MarketDeclareCell,
  MarketDeclareSlot,
  MarketDeclareUser,
  MarketDemand,
  MarketDemandSummary
} from '../types';
import { buildFilterOptions, matchesFilter } from './filterOptions';

/** 市场交易页申报遵从率 */
export const MARKET_COMPLIANCE_RATE = '91.8%';

/** 市场交易页市场发布需求，按近期交易日期降序排列 */
export const MARKET_DEMANDS: MarketDemand[] = [
  { id: 'XHSC070001', type: '日前', pushStatus: '已推送', region: '西宁市需求区', totalPower: '342.98 MW', date: '2026-10-16', method: '按量申报', status: '申报中' },
  { id: 'XHSC070002', type: '多月', pushStatus: '未推送', region: '海西州储能区', totalPower: '680.50 MW', date: '2026-10-18', method: '按量申报', status: '待发布' },
  { id: 'XHSC070003', type: '年度', pushStatus: '未推送', region: '全省网架区', totalPower: '1,450.20 MW', date: '2026-12-31', method: '比例申报', status: '草稿' },
  { id: 'XHSC070004', type: '日内', pushStatus: '已推送', region: '海东市负荷区', totalPower: '210.40 MW', date: '2026-10-16', method: '按量申报', status: '撮合中' },
  { id: 'XHSC070005', type: '日前', pushStatus: '已推送', region: '海南州光伏区', totalPower: '512.60 MW', date: '2026-10-17', method: '按量申报', status: '申报中' },
  { id: 'XHSC070006', type: '多月', pushStatus: '未推送', region: '玉树州清洁区', totalPower: '180.00 MW', date: '2026-11-01', method: '阶梯申报', status: '待发布' },
];

/** 市场交易页市场出清结果与执行，按出清总量降序排列 */
export const MARKET_CLEARINGS: MarketClearing[] = [
  { id: 'XHSC070001', type: '日前', execStatus: '待执行', subject: '用户申报', region: '西宁市需求区', clearingPower: '342.98 MW', declarePower: '432.12 MW', rate: '90.12%' },
  { id: 'XHSC070002', type: '日内', execStatus: '已执行', subject: '用户申报', region: '海东市负荷区', clearingPower: '210.40 MW', declarePower: '240.00 MW', rate: '87.65%' },
  { id: 'XHSC070003', type: '多月', execStatus: '待执行', subject: '厂站申报', region: '海南州光伏区', clearingPower: '512.60 MW', declarePower: '550.00 MW', rate: '93.20%' },
  { id: 'XHSC070004', type: '年度', execStatus: '已执行', subject: '厂站申报', region: '海西州储能区', clearingPower: '680.50 MW', declarePower: '720.00 MW', rate: '94.50%' },
  { id: 'XHSC070005', type: '日前', execStatus: '待执行', subject: '用户申报', region: '全省网架区', clearingPower: '1,450.20 MW', declarePower: '1,600.00 MW', rate: '90.64%' },
];

/** 市场交易页用户申报明细用户列表，按最近申报时间降序排列 */
export const MARKET_DECLARE_USERS: MarketDeclareUser[] = [
  { name: '青海盐湖化工高载能总厂', totalDeclare: '654.80 kW', price: '10.50 元', time: '2026-10-16 10:30' },
  { name: '西宁经济开发区大数据中心', totalDeclare: '520.40 kW', price: '9.80 元', time: '2026-10-16 10:15' },
  { name: '格尔木光储一体化新能源基站', totalDeclare: '480.20 kW', price: '10.20 元', time: '2026-10-16 09:50' },
  { name: '柴达木盆地智慧算力集群', totalDeclare: '710.00 kW', price: '9.90 元', time: '2026-10-16 09:30' },
  { name: '青海省电网负荷柔性聚合服务中心', totalDeclare: '890.50 kW', price: '10.80 元', time: '2026-10-16 09:00' },
];

/** 市场交易页用户申报明细时段（00:00 起每 15 分钟一档） */
export const MARKET_BASE_TIME_SLOTS: string[] = [
  '00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30', '01:45',
  '02:00', '02:15', '02:30', '02:45', '03:00', '03:15', '03:30', '03:45',
  '04:00', '04:15', '04:30', '04:45', '05:00', '05:15', '05:30', '05:45',
  '06:00', '06:15', '06:30', '06:45', '07:00', '07:15'
];

/** 市场交易页申报网格时段列 */
export const MARKET_DECLARE_TIME_SLOTS: string[] = ['00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30'];

/** 市场交易页申报网格日期行 */
export const MARKET_DECLARE_DATES: string[] = ['10-11', '10-12', '10-13', '10-14', '10-15', '10-16', '10-17', '10-18', '10-19', '10-20', '10-21'];

/** 按用户序号取申报明细时段槽位：功率与价格按用户系数逐档推导 */
export function getMarketUserSlots(userIndex: number): MarketDeclareSlot[] {
  const multiplier = [1.0, 0.85, 0.92, 1.15, 1.3][userIndex] || 1.0;
  const priceBase = [2.32, 2.15, 2.45, 2.20, 2.55][userIndex] || 2.32;
  return MARKET_BASE_TIME_SLOTS.map((time, idx) => {
    const wave = Math.sin((idx / MARKET_BASE_TIME_SLOTS.length) * Math.PI * 2) * 18;
    const power = Math.max(10, (48 + wave) * multiplier).toFixed(2);
    const price = (priceBase + (idx % 3) * 0.05).toFixed(2);
    return { time, power, price };
  });
}

/** 构建市场交易页申报网格：每格申报量与申报价格按日期与时段逐格推导 */
export function buildMarketDeclareGrid(variant: 'initial' | 'reset'): { [key: string]: MarketDeclareCell } {
  const grid: { [key: string]: MarketDeclareCell } = {};
  MARKET_DECLARE_DATES.forEach((d, dIdx) => {
    MARKET_DECLARE_TIME_SLOTS.forEach((t, tIdx) => {
      if (variant === 'initial') {
        const seed = (dIdx + 1) * (tIdx + 1);
        const powerVal = (120 + (seed % 45) + (tIdx * 0.6)).toFixed(2);
        const priceVal = (370 + (seed % 35) + (dIdx * 0.4)).toFixed(2);
        grid[`${d}-${t}`] = { declarePower: powerVal, declarePrice: priceVal };
      } else {
        const seed = (dIdx + 2) * (tIdx + 3);
        grid[`${d}-${t}`] = {
          declarePower: (125 + (seed % 50)).toFixed(2),
          declarePrice: (375 + (seed % 40)).toFixed(2)
        };
      }
    });
  });
  return grid;
}

/** 带单位电量字符串转数值 */
function parsePower(value: string): number {
  const parsed = Number.parseFloat(value.replace(/,/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

/** 今日市场总出清规模：出清结果各条出清总量之和，随出清数据实时汇总 */
export function summarizeMarketClearingTotal(clearings: MarketClearing[]): string {
  const total = clearings.reduce((sum, item) => sum + parsePower(item.clearingPower), 0);
  return total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 市场交易类型展示名：数据里的简写映射为下拉完整叫法，未知类型原样展示 */
const MARKET_TYPE_LABELS: Record<string, string> = {
  日前: '日前现货',
  日内: '日内现货',
  多月: '多月长协',
  年度: '年度长协',
};

const marketTypeLabel = (type: string): string => MARKET_TYPE_LABELS[type] ?? type;

/** 发布需求交易类型选项：由需求数据去重推导（含日内等全部实际类型） */
export function getMarketDemandTypeOptions(demands: MarketDemand[]): FilterOption[] {
  return buildFilterOptions(demands, (d) => d.type, '全部交易类型', marketTypeLabel);
}

/** 发布需求推送状态选项：随批量推送等状态变更实时更新计数 */
export function getMarketPushStatusOptions(demands: MarketDemand[]): FilterOption[] {
  return buildFilterOptions(demands, (d) => d.pushStatus, '全部状态');
}

/** 出清结果执行状态选项：由出清数据去重推导 */
export function getMarketExecStatusOptions(clearings: MarketClearing[]): FilterOption[] {
  return buildFilterOptions(clearings, (c) => c.execStatus, '全部执行类型');
}

/** 出清结果申报主体选项：由出清数据去重推导 */
export function getMarketSubjectOptions(clearings: MarketClearing[]): FilterOption[] {
  return buildFilterOptions(clearings, (c) => c.subject, '全部主体');
}

/** 按交易类型与推送状态筛选市场发布需求 */
export function filterMarketDemands(
  demands: MarketDemand[],
  typeFilter: string,
  pushStatusFilter: string
): MarketDemand[] {
  return demands.filter(
    (d) => matchesFilter(typeFilter, d.type) && matchesFilter(pushStatusFilter, d.pushStatus)
  );
}

/** 按执行状态与申报主体筛选市场出清结果 */
export function filterMarketClearings(
  clearings: MarketClearing[],
  execStatusFilter: string,
  subjectFilter: string
): MarketClearing[] {
  return clearings.filter(
    (c) => matchesFilter(execStatusFilter, c.execStatus) && matchesFilter(subjectFilter, c.subject)
  );
}

function formatPower(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 筛选后发布需求汇总：条数与交易总量合计随筛选实时联动 */
export function summarizeMarketDemands(demands: MarketDemand[]): MarketDemandSummary {
  return {
    count: demands.length,
    totalPower: formatPower(demands.reduce((sum, d) => sum + parsePower(d.totalPower), 0)),
  };
}

/** 筛选后出清结果汇总：条数、出清总量与申报总量合计随筛选实时联动 */
export function summarizeMarketClearings(clearings: MarketClearing[]): MarketClearingSummary {
  return {
    count: clearings.length,
    clearingPower: formatPower(clearings.reduce((sum, c) => sum + parsePower(c.clearingPower), 0)),
    declarePower: formatPower(clearings.reduce((sum, c) => sum + parsePower(c.declarePower), 0)),
  };
}

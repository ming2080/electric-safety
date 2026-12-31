import {
  GenerationGauge,
  GenerationInverter,
  GenerationPeriodStat,
  GenerationSummaryCard,
  GenerationZoneGroup,
  GenerationZoneInfo,
  GenerationCurveSummary,
  InverterFilterSummary,
  InverterLoadTier,
  InverterLoadTierCount,
  InverterSortKey
} from '../types';

/** 监测综合信息：6 张汇总卡 */
export const GENERATION_SUMMARY_CARDS: GenerationSummaryCard[] = [
  {
    label: '当前总装机容量',
    value: '13234.13',
    unit: 'mW',
    valueColorClass: 'text-cyan-300',
    footnote: '较上月 1.23%',
    footnoteType: 'up',
    badge: '装机容量',
    badgeColorClass: 'text-cyan-400 bg-cyan-950 border-cyan-800'
  },
  {
    label: '当前出力设备数',
    value: '56',
    unit: '个',
    valueColorClass: 'text-white',
    footnote: '总设备数58个',
    footnoteType: 'plain',
    badge: '出力设备',
    badgeColorClass: 'text-amber-400 bg-amber-950 border-amber-800'
  },
  {
    label: '当前实时功率',
    value: '9446.54',
    unit: 'mW',
    valueColorClass: 'text-amber-300',
    footnote: '较上月 11.23%',
    footnoteType: 'up',
    badge: '发电功率',
    badgeColorClass: 'text-emerald-400 bg-emerald-950 border-emerald-800'
  },
  {
    label: '今日发电量',
    value: '13234.13',
    unit: 'kW/h',
    valueColorClass: 'text-cyan-300',
    footnote: '较昨日 3.52% ↓',
    footnoteType: 'down',
    badge: '日发电量',
    badgeColorClass: 'text-indigo-400 bg-indigo-950 border-indigo-800'
  },
  {
    label: '本月发电量',
    value: '2346.54',
    unit: 'mW/h',
    valueColorClass: 'text-emerald-300',
    footnote: '较上月 33.52%',
    footnoteType: 'up',
    badge: '月发电量',
    badgeColorClass: 'text-purple-400 bg-purple-950 border-purple-800'
  },
  {
    label: '本年度发电量',
    value: '12245.09',
    unit: 'mW/h',
    valueColorClass: 'text-yellow-300',
    footnote: '较上年 43.52%',
    footnoteType: 'up',
    badge: '年发电量',
    badgeColorClass: 'text-yellow-500 bg-yellow-950 border-yellow-800'
  }
];

/** 资源发电监测左侧树：光伏发电分组含 6 个屋顶光伏区域，风力发电分组暂无下级区域 */
export const GENERATION_ZONE_GROUPS: GenerationZoneGroup[] = [
  {
    id: 'pv',
    name: '光伏发电',
    icon: 'sun',
    iconColorClass: 'text-amber-400',
    zones: [
      '区域1屋顶光伏', '区域2屋顶光伏', '区域3屋顶光伏',
      '区域1屋顶光伏', '区域2屋顶光伏', '区域3屋顶光伏'
    ]
  },
  {
    id: 'wind',
    name: '风力发电',
    icon: 'wind',
    iconColorClass: 'text-cyan-400',
    zones: []
  }
];

/** 选中区域的并网信息（辐照度、装机容量、上网电价、并网类型与日期） */
export const GENERATION_ZONE_INFO: GenerationZoneInfo = {
  irradiance: '45.89 W/m²',
  capacity: '159kW',
  tariff: '0.6603元/度',
  gridType: '自发自用余电上网',
  gridDate: '2026-10-16'
};

/** 实时功率与今日发电量仪表盘 */
export const GENERATION_GAUGES: GenerationGauge[] = [
  {
    label: '实时功率',
    value: '122.23',
    unit: 'kW',
    valueColorClass: 'text-cyan-300',
    ringClass: 'border-cyan-500/30 border-t-cyan-400',
    glowClass: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]'
  },
  {
    label: '今日发电量',
    value: '232.23',
    unit: 'kWh',
    valueColorClass: 'text-amber-300',
    ringClass: 'border-amber-500/30 border-t-amber-400',
    glowClass: 'shadow-[0_0_15px_rgba(245,158,11,0.3)]'
  }
];

/** 本月 / 本年 / 累计发电量与预估收益 */
export const GENERATION_PERIOD_STATS: GenerationPeriodStat[] = [
  {
    label: '本月发电量 (kWh)',
    value: '2,955.49',
    valueColorClass: 'text-slate-400',
    revenueLabel: '本月预估收益',
    revenueValue: '955.49 元',
    revenueColorClass: 'text-cyan-300'
  },
  {
    label: '本年发电量 (万kWh)',
    value: '1.31 万kWh',
    valueColorClass: 'text-cyan-300',
    revenueLabel: '本年预估收益',
    revenueValue: '2,955.49 元',
    revenueColorClass: 'text-amber-300'
  },
  {
    label: '累计发电量 (万kWh)',
    value: '13.31 万kWh',
    valueColorClass: 'text-emerald-300',
    revenueLabel: '累计收益',
    revenueValue: '52,955.49 元',
    revenueColorClass: 'text-emerald-400'
  }
];

/** 24 小时时段（1点至23点） */
export const GENERATION_HOURS: string[] = Array.from({ length: 23 }, (_, i) => `${i + 1}点`);

/** 发电量曲线（kW/h）：按 1点至23点顺序排列 */
export const GENERATION_POWER_CURVE: number[] = [0, 0, 45, 120, 250, 380, 520, 710, 840, 950, 780, 620, 450, 310, 210, 120, 40, 10, 0, 0, 0, 0, 0];

/** 预估收益柱状图（元）：按 1点至23点顺序排列 */
export const GENERATION_REVENUE_BARS: number[] = [0, 0, 12, 35, 75, 120, 180, 250, 320, 410, 520, 680, 590, 450, 320, 210, 130, 45, 10, 0, 0, 0, 0];

/** 主路正常并网逆变器组：逆变器遥测，按近期时间降序排列 */
export const GENERATION_NORMAL_INVERTERS: GenerationInverter[] = [
  { status: '正常', sn: '6T2339033497', name: 'INV-6T2339033497', rated: '40.000 kW', active: '8.804 kW', daily: '31.57 kWh', total: '4.2万kWh' },
  { status: '正常', sn: '6T2339045937', name: 'INV-6T2339045937', rated: '40.000 kW', active: '8.804 kW', daily: '23.57 kWh', total: '4.2万kWh' },
  { status: '正常', sn: 'TA2350054328', name: 'INV-TA2350054328', rated: '40.000 kW', active: '8.804 kW', daily: '31.57 kWh', total: '4.2万kWh' }
];

/** 支路告警或降额运行逆变器组：逆变器遥测，按近期时间降序排列 */
export const GENERATION_ABNORMAL_INVERTERS: GenerationInverter[] = [
  { status: '异常', sn: '6T2339033497', name: 'INV-6T2339033497', rated: '40.000 kW', active: '0.00kW', daily: '12.00 kWh', total: '4.2万kWh' },
  { status: '正常', sn: '6T2339045937', name: 'INV-6T2339045937', rated: '40.000 kW', active: '8.804 kW', daily: '23.57 kWh', total: '4.2万kWh' },
  { status: '正常', sn: 'TA2350054328', name: 'INV-TA2350054328', rated: '40.000 kW', active: '8.804 kW', daily: '31.57 kWh', total: '4.2万kWh' }
];

/** 发电曲线与收益汇总：峰值功率及其时段、收益合计与峰值由逐时数据推导 */
export function summarizeGenerationCurve(
  hours: string[],
  power: number[],
  revenue: number[]
): GenerationCurveSummary {
  const peakPower = power.length ? Math.max(...power) : 0;
  return {
    peakPower,
    peakHour: hours[power.indexOf(peakPower)] ?? '',
    totalRevenue: revenue.reduce((s, v) => s + v, 0),
    peakRevenue: revenue.length ? Math.max(...revenue) : 0
  };
}

/** 逆变器负载率分档阈值（%）：达到该值视为正常出力，介于 0 与该值之间为降额运行 */
export const INVERTER_LOAD_RATE_THRESHOLD = 20;

/** 逆变器排序选项：值与中文标签，页面下拉由配置驱动渲染 */
export const INVERTER_SORT_OPTIONS: { value: InverterSortKey; label: string }[] = [
  { value: 'loadRate', label: '按负载率降序' },
  { value: 'active', label: '按实时功率降序' },
  { value: 'daily', label: '按当日发电量降序' },
  { value: 'rated', label: '按额定功率降序' }
];

/** 解析带单位的功率/电量字符串为数值（如 '8.804 kW'、'4.2万kWh'），无法解析时为 0 */
export function parseInverterValue(text: string): number {
  const value = parseFloat(text);
  if (Number.isNaN(value)) return 0;
  return text.includes('万') ? value * 10000 : value;
}

/** 逆变器负载率（%）：实时功率占额定功率比例，额定功率为 0 时为 0 */
export function inverterLoadRate(inv: GenerationInverter): number {
  const rated = parseInverterValue(inv.rated);
  if (!rated) return 0;
  return (parseInverterValue(inv.active) / rated) * 100;
}

/** 由负载率推导分档：无出力 / 降额运行 / 正常出力 */
export function inverterLoadTier(inv: GenerationInverter): InverterLoadTier {
  const rate = inverterLoadRate(inv);
  if (rate <= 0) return '无出力';
  return rate >= INVERTER_LOAD_RATE_THRESHOLD ? '正常出力' : '降额运行';
}

/** 负载率分档计数：按正常出力、降额运行、无出力固定顺序返回，供筛选下拉带计数 */
export function countInverterLoadTiers(inverters: GenerationInverter[]): InverterLoadTierCount[] {
  const tiers: InverterLoadTier[] = ['正常出力', '降额运行', '无出力'];
  return tiers.map((tier) => ({
    tier,
    count: inverters.filter((inv) => inverterLoadTier(inv) === tier).length
  }));
}

/** 逆变器列表排序：按所选指标降序，不改变原数组顺序 */
export function sortInverters(inverters: GenerationInverter[], sortKey: InverterSortKey): GenerationInverter[] {
  const metric = (inv: GenerationInverter): number => {
    switch (sortKey) {
      case 'active':
        return parseInverterValue(inv.active);
      case 'daily':
        return parseInverterValue(inv.daily);
      case 'rated':
        return parseInverterValue(inv.rated);
      default:
        return inverterLoadRate(inv);
    }
  };
  return [...inverters].sort((a, b) => metric(b) - metric(a));
}

/** 筛选后逆变器汇总：台数、异常数、实时功率合计与负载率分档随筛选联动 */
export function summarizeFilteredInverters(inverters: GenerationInverter[]): InverterFilterSummary {
  const abnormal = inverters.filter((inv) => inv.status === '异常').length;
  const active = inverters.reduce((s, inv) => s + parseInverterValue(inv.active), 0);
  const tierCounts = countInverterLoadTiers(inverters);
  const avgLoadRate = inverters.length
    ? inverters.reduce((s, inv) => s + inverterLoadRate(inv), 0) / inverters.length
    : 0;
  return {
    count: inverters.length,
    abnormal,
    normal: inverters.length - abnormal,
    activePower: active.toLocaleString('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
    avgLoadRate: Math.round(avgLoadRate * 10) / 10,
    deratedCount: tierCounts.find((item) => item.tier === '降额运行')?.count ?? 0,
    stoppedCount: tierCounts.find((item) => item.tier === '无出力')?.count ?? 0
  };
}

export interface GenerationInverterSummary {
  /** 逆变器总数 */
  total: number;
  /** 状态为异常的逆变器数 */
  abnormalCount: number;
  /** 正常运行的逆变器数 */
  normalCount: number;
}

/** 由两组逆变器遥测数据汇总总数与异常数：设备监测小标题随逆变器状态实时变化 */
export function summarizeGenerationInverters(inverters: GenerationInverter[]): GenerationInverterSummary {
  const abnormalCount = inverters.filter((inv) => inv.status === '异常').length;
  return {
    total: inverters.length,
    abnormalCount,
    normalCount: inverters.length - abnormalCount
  };
}

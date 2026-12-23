import {
  GenerationGauge,
  GenerationInverter,
  GenerationPeriodStat,
  GenerationSummaryCard,
  GenerationZoneGroup,
  GenerationZoneInfo,
  GenerationCurveSummary,
  InverterFilterSummary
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

/** 筛选后逆变器汇总：台数、异常数与实时功率合计随状态/关键字筛选联动 */
export function summarizeFilteredInverters(inverters: GenerationInverter[]): InverterFilterSummary {
  const abnormal = inverters.filter((inv) => inv.status === '异常').length;
  const active = inverters.reduce((s, inv) => s + (parseFloat(inv.active) || 0), 0);
  return {
    count: inverters.length,
    abnormal,
    normal: inverters.length - abnormal,
    activePower: active.toLocaleString('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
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

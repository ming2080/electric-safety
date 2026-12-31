export type UserRole = 'admin' | 'supervisor' | 'inspector';

export interface User {
  username: string;
  name: string;
  role: UserRole;
  roleLabel: string;
  department: string;
}

export type HazardLevel = '重大隐患' | '较大隐患' | '一般隐患';
export type HazardStatus = '待整改' | '整改中' | '复查验收' | '已闭环';

export interface HazardItem {
  id: string;
  code: string;
  title: string;
  station: string;
  voltageLevel: string;
  level: HazardLevel;
  status: HazardStatus;
  discoveredDate: string;
  deadline: string;
  responsiblePerson: string;
  department: string;
  description: string;
  aiSuggestion?: string;
  coordinates: { x: number; y: number };
}

export interface SubstationNode {
  id: string;
  name: string;
  voltage: string;
  loadRate: number; // percentage
  temperature: number; // °C
  status: '正常' | '预警' | '危险';
  hazardsCount: number;
}

export type WorkOrderLevel = '紧急' | '严重' | '一般';
export type WorkOrderStatus = '待处理' | '已归档';

export interface WorkOrder {
  id: number;
  code: string;
  name: string;
  region: string;
  owner: string;
  level: WorkOrderLevel;
  alarmType: string;
  duration: string;
  disposalStatus: string;
  status: WorkOrderStatus;
  genTime: string;
  handleTime: string;
}

/** 厂站全景图上的建筑点位 */
export interface PanoramaBuilding {
  id: string;
  number: string;
  name: string;
  isOverload: boolean;
  p: string;
  e: string;
  pvBadge?: string;
  chargerBadge?: string;
  storageBadge?: string;
  x: number; // 百分比
  y: number; // 百分比
  pvPower: string;
  temp: string;
  note?: string;
}

/** 全景图上的变压器点位 */
export interface PanoramaTransformer {
  id: string;
  name: string;
  p: string;
  t: string;
  x: number;
  y: number;
  isWarning: boolean;
}

/** 全景图上的储能站 / 充电站徽标 */
export interface PanoramaFacility {
  name: string;
  type: 'storage' | 'charging';
  x: number;
  y: number;
}

/** 逐时用电量柱状图数据点 */
export interface HourlyConsumptionPoint {
  hour: string;
  today: number;
  tomorrow: number;
}

/** 实时负荷及预测曲线数据点 */
export interface RealtimeLoadPoint {
  time: string;
  today: number;
  tomorrow: number;
}

export type RealtimeAlarmLevel = '严重' | '紧急' | '一般';
export type RealtimeAlarmStatus = '未处置' | '已处置';

/** 厂站全景页底部故障告警流，按时间降序排列 */
export interface RealtimeAlarm {
  id: string;
  level: RealtimeAlarmLevel;
  status: RealtimeAlarmStatus;
  device: string;
  time: string;
  detail: string;
  action: string;
}

export type DisposalAlarmLevel = '紧急' | '严重' | '一般';
export type DisposalAlarmStatus = '未处置' | '已处置';

/** 告警处置页明细表中的一条告警记录，按发生时间降序排列 */
export interface DisposalAlarm {
  id: number;
  code: string;
  name: string;
  type: string;
  region: string;
  owner: string;
  level: DisposalAlarmLevel;
  alarmType: string;
  value: string;
  duration: string;
  status: DisposalAlarmStatus;
  time: string;
}

export interface WorkOrderFilterOptions {
  levels: WorkOrderLevel[];
  regions: string[];
  statuses: WorkOrderStatus[];
  alarmTypes: string[];
}

export interface AlarmFilterOptions {
  deviceTypes: string[];
  levels: DisposalAlarmLevel[];
  statuses: DisposalAlarmStatus[];
  regions: string[];
  alarmTypes: string[];
}

/** 告警类型概况卡片的一行统计 */
export interface AlarmTypeStat {
  label: string;
  percent: string;
  count: number;
  colorClass: string;
}

/** 告警设备类型卡片的一格统计 */
export interface AlarmDeviceTypeStat {
  label: string;
  count: number;
  /** 占全部告警设备类型的比例，由计数汇总推导 */
  sharePercent: string;
  colorClass: string;
}

/** 区域告警概况柱状图的一根柱 */
export interface RegionalAlarmBar {
  label: string;
  /** 该区域告警数，柱高与颜色均由此推导 */
  count: number;
  /** 相对最高区域的柱高百分比（0–100） */
  heightPercent: number;
  colorClass: string;
}

/** 工单处理弹窗详情：由所选工单与系统时间推导 */
export interface WorkOrderProcessDetail {
  id: number;
  code: string;
  name: string;
  deviceNo: string;
  region: string;
  customer: string;
  level: WorkOrderLevel;
  alarmType: string;
  alarmTime: string;
  duration: string;
  phenomenon: string;
  reason: string;
  processSteps: string;
  resolved: '是' | '否';
  handleTime: string;
  operator: string;
}

export type FlexibleLoadZoneStatus = '正常运行' | '今日负荷过高';

/** 柔性负荷页 10kV 网架区域 */
export interface FlexibleLoadZone {
  id: number;
  name: string;
  /** 当前负荷（kW） */
  loadKw: number;
  /** 额定容量（kW） */
  capacityKw: number;
  status: FlexibleLoadZoneStatus;
  /** 接入智能终端数 */
  devices: number;
  /** 配电变压器台数 */
  transformers: number;
}

/** 故障处置工单弹窗的默认设备信息 */
export interface FlexibleLoadFaultDevice {
  name: string;
  code: string;
  region: string;
  customer: string;
  level: string;
  alarmType: string;
  time: string;
  duration: string;
  phenomenon: string;
  analysis: string;
  process: string;
  isResolved: '是' | '否';
  disposeTime: string;
  operator: string;
}

/** 柔性负荷调控滑杆配置：取值范围、步进、默认值与刻度标注 */
export interface FlexibleLoadDispatchConfig {
  minKw: number;
  maxKw: number;
  stepKw: number;
  defaultKw: number;
  marks: { valueKw: number; label: string }[];
}

/** 柔性负荷区域状态筛选：全部状态或某一具体状态 */
export type FlexibleLoadZoneStatusFilter = '全部状态' | FlexibleLoadZoneStatus;

/** 柔性调控目标功率评估：与所选区域可中断潜力对比后的分档结论 */
export interface FlexibleLoadDispatchAssessment {
  /** 目标功率占可中断潜力的百分比（保留一位小数，潜力为 0 时为 0） */
  ratioPercent: number;
  /** 分档：合理（≤80%）、偏高（80%–100%）、超出潜力（>100%） */
  level: '合理' | '偏高' | '超出潜力';
  /** 面向调度员的提示文案 */
  message: string;
}

/** 柔性负荷区域子设备遥测：由区域负荷、容量推导，不逐区写死 */
export interface FlexibleLoadZoneTelemetry {
  /** 母线进线电压（kV） */
  voltageKv: number;
  /** 母线进线电流（A） */
  currentA: number;
  /** 主变油温（°C） */
  oilTempC: number;
  /** 空调与生产负荷终端群可中断潜力（kW） */
  interruptibleKw: number;
}

export type EnergyMonitoringRecordStatus = 'normal' | 'warning' | 'mild_alert' | 'critical';

/** 能耗监测页监测快照记录 */
export interface EnergyMonitoringRecord {
  id: string;
  time: string;
  circuit: string;
  type: string;
  /** 实时负荷（kW，负值表示放电/反向送电） */
  realtimeLoad: number;
  /** 累计用能（kWh） */
  accumulatedKWh: number;
  powerFactor: number;
  copRate: string;
  status: string;
  statusType: EnergyMonitoringRecordStatus;
  warning: string;
  advice: string;
}

/** 能耗趋势曲线点：日粒度含光伏消纳，月/年粒度不含 */
export interface EnergyTrendPoint {
  time: string;
  load: number;
  baseline: number;
  pv?: number;
  tag: string;
  peak?: boolean;
}

/** 能耗监测页设备能效监测条目 */
export interface EquipmentEfficiency {
  name: string;
  category: string;
  cop: number;
  copBenchmark: number;
  copStatus: string;
  loadRate: number;
  powerFactor: number;
  actualPower: string;
  dailyKWh: string;
  health: number;
  isWarning: boolean;
}

/** 能耗预警监测单日汇总 */
export interface EnergyWarningDay {
  date: string;
  critical: number;
  moderate: number;
  mild: number;
  totalOverloadKWh: number;
  status: string;
}

/** 尖峰平谷用电结构分段 */
export interface EnergyTariffSegment {
  name: string;
  pct: number;
  kwh: string;
  color: string;
  price: string;
}

export type GenerationSummaryTrend = 'up' | 'down' | 'plain';

/** 发电监测页监测综合信息汇总卡 */
export interface GenerationSummaryCard {
  label: string;
  value: string;
  unit: string;
  valueColorClass: string;
  footnote: string;
  footnoteType: GenerationSummaryTrend;
  badge: string;
  badgeColorClass: string;
}

/** 发电监测页资源树分组（光伏 / 风力） */
export interface GenerationZoneGroup {
  id: 'pv' | 'wind';
  name: string;
  icon: 'sun' | 'wind';
  iconColorClass: string;
  zones: string[];
}

/** 发电监测页选中区域的并网信息 */
export interface GenerationZoneInfo {
  irradiance: string;
  capacity: string;
  tariff: string;
  gridType: string;
  gridDate: string;
}

/** 发电监测页仪表盘数值（实时功率 / 今日发电量） */
export interface GenerationGauge {
  label: string;
  value: string;
  unit: string;
  valueColorClass: string;
  ringClass: string;
  glowClass: string;
}

/** 发电监测页分期发电量与预估收益 */
export interface GenerationPeriodStat {
  label: string;
  value: string;
  valueColorClass: string;
  revenueLabel: string;
  revenueValue: string;
  revenueColorClass: string;
}

export type GenerationInverterStatus = '正常' | '异常';

/** 发电监测页逆变器遥测记录，按近期时间降序排列 */
export interface GenerationInverter {
  status: GenerationInverterStatus;
  sn: string;
  name: string;
  rated: string;
  active: string;
  daily: string;
  total: string;
}

/** 日清分结算页清分记录，按近期执行时间降序排列 */
export interface DailyClearingRecord {
  id: number;
  userNo: string;
  name: string;
  type: string;
  trades: number;
  clearingPower: string;
  execPower: string;
  rate: string;
  startTime: string;
  endTime: string;
  price: string;
  revenue: string;
}

/** 日清分结算页执行明细弹窗默认记录 */
export interface DailyClearingDetailRecord {
  userNo: string;
  name: string;
  clearingPower: string;
  execPower: string;
  rate: string;
  price: string;
}

/** 日清分结算页对账单生成弹窗默认记录 */
export interface DailyClearingGenerateRecord {
  userNo: string;
  name: string;
  type: string;
  region: string;
  account: string;
  bank: string;
  contact: string;
  phone: string;
  energy: string;
  revenue: string;
  bonus: string;
  total: string;
  period: string;
}

/** 日清分结算页逐小时出清功率柱 */
export interface HourlyPowerSlot {
  hour: string;
  power: number;
  isControl: boolean;
}

/** 日清分结算页对账单交易明细行，按近期执行日期降序排列 */
export interface DailyClearingTradeRow {
  type: string;
  code: string;
  date: string;
  energy: string;
  price: string;
  fee: string;
}

/** 月度结算页账单状态 */
export type MonthlySettlementStatus = '待生成' | '待确认' | '待结算' | '已结算';

/** 月度结算页结算明细记录，按近期记录降序排列 */
export interface MonthlySettlementRecord {
  id: number;
  code: string;
  name: string;
  type: string;
  hours: number;
  trades: number;
  energy: string;
  profit: string;
  bonus: string;
  total: string;
  status: MonthlySettlementStatus;
}

/** 月度结算页账单结算概况卡片 */
export interface MonthlySettlementOverviewCard {
  label: string;
  value: string;
  unit: string;
  changeText: string;
  changeDirection: 'up' | 'down';
  tag: string;
  tagClass: string;
  valueClass: string;
}

/** 月度结算页月结算对账单弹窗记录 */
export interface MonthlySettlementBillItem {
  code: string;
  name: string;
  type: string;
  region: string;
  account: string;
  bank: string;
  contact: string;
  phone: string;
  energy: string;
  revenue: string;
  bonus: string;
  total: string;
  period: string;
}

/** 月度结算页对账单交易明细行，按近期执行日期降序排列 */
export interface MonthlySettlementTradeRow {
  type: string;
  code: string;
  date: string;
  energy: string;
  price: string;
  cost: string;
}

/** 市场交易页发布需求状态 */
export type MarketDemandStatus = '申报中' | '待发布' | '草稿' | '撮合中';

/** 市场交易页市场发布需求 */
export interface MarketDemand {
  id: string;
  type: string;
  pushStatus: '已推送' | '未推送';
  region: string;
  totalPower: string;
  date: string;
  method: string;
  status: MarketDemandStatus;
}

/** 市场交易页市场出清结果 */
export interface MarketClearing {
  id: string;
  type: string;
  execStatus: '待执行' | '已执行';
  subject: string;
  region: string;
  clearingPower: string;
  declarePower: string;
  rate: string;
}

/** 市场交易页用户申报明细用户 */
export interface MarketDeclareUser {
  name: string;
  totalDeclare: string;
  price: string;
  time: string;
}

/** 市场交易页用户申报明细时段槽位 */
export interface MarketDeclareSlot {
  time: string;
  power: string;
  price: string;
}

/** 市场交易页申报网格单元格 */
export interface MarketDeclareCell {
  declarePower: string;
  declarePrice: string;
}

/** 首页电力市场概况分时曲线点：发布、出清与执行电量，单位 MW */
export interface DashboardMarketOverviewPoint {
  time: string;
  publish: number;
  clearing: number;
  execute: number;
}

/** 首页交易结算概况月度结算：结算电量单位 MWh，结算电费单位万元 */
export interface DashboardSettlementMonth {
  month: string;
  energy: number;
  fee: number;
}

/** 首页近期业务记录：出清/结算明细，按时间降序排列；totalYuan 为当单金额数值，用于合计汇总 */
export interface DashboardBusinessRecord {
  time: string;
  code: string;
  title: string;
  power: string;
  price: string;
  total: string;
  totalYuan: number;
  status: '已生效结算' | '已归档';
}

/** 首页发电资源明细：装机容量、本月出力预测与实测出力单位均为 mW */
export interface DashboardGenerationResource {
  id: number;
  code: string;
  name: string;
  capacity: number;
  predicted: number;
  actual: number;
}

/** 首页区域隐患分布基准：隐患数为所选月份为 5 月时的基准值，风险与坐标为固定展示信息 */
export interface DashboardRegionBase {
  name: string;
  baseHazards: number;
  risk: '低风险' | '中风险' | '高风险';
  status: '正常' | '预警' | '严控';
  x: number;
  y: number;
  /** 区域内电厂总数，单位：个 */
  plantCount: number;
  /** 区域可调负荷占全省比例，各区域合计为 1 */
  loadShare: number;
  /** 当月新增隐患占区域隐患总数的比例 */
  newHazardRate: number;
}

/** 首页区域隐患分布：隐患数随所选月份实时推导 */
export interface DashboardRegion {
  name: string;
  hazards: number;
  risk: '低风险' | '中风险' | '高风险';
  status: '正常' | '预警' | '严控';
  x: number;
  y: number;
  plantCount: number;
  loadShare: number;
  newHazardRate: number;
}

/** 首页地图负荷三项：可调 / 响应 / 剩余可调，单位 mW，均为两位小数字符串 */
export interface DashboardTopLedData {
  adjustable: string;
  response: string;
  remaining: string;
}

/** 首页选中区域运营概况：负荷三项由全省值按区域占比推导，新增隐患由隐患总数按比例推导 */
export interface DashboardRegionOperation {
  load: DashboardTopLedData;
  plantCount: number;
  hazards: number;
  newHazards: number;
  risk: DashboardRegion['risk'];
  status: DashboardRegion['status'];
}

/** 首页资源明细出力曲线点：val 为相对出力值，展示时按 2.1 折算为 kW */
export interface DashboardDetailChartPoint {
  time: string;
  val: number;
}

export type DashboardDetailChartMode = 'day' | 'month' | 'year';

/** 用电资源管理各地市虚拟电厂概况：总数与本月新增数单位均为个 */
export interface DashboardVppCityOverview {
  city: string;
  total: number;
  newCount: number;
}

/** 用电资源管理负荷曲线点：adj 为可调负荷/电量，resp 为响应负荷/电量，单位随粒度变化 */
export interface DashboardConsumptionLoadPoint {
  label: string;
  adj: number;
  resp: number;
}

export type DashboardConsumptionLoadCurveMode = 'day' | 'month' | 'year';

/** 用电资源管理负荷曲线：unit 为展示单位，maxVal 为纵轴上限 */
export interface DashboardConsumptionLoadCurve {
  unit: string;
  maxVal: number;
  points: DashboardConsumptionLoadPoint[];
}

/** 发布卡详情弹窗负荷需求明细点：val 为需求负荷、bidVal 为出清负荷，单位均为 mW */
export interface DashboardPublishCardLoadPoint {
  time: string;
  val: number;
  bidVal: number;
}

/** 首页虚拟电厂响应情况（发电型）时序点：adj 为可调出力、resp 为响应出力，单位均为 kW */
export interface DashboardVppGenerationResponsePoint {
  time: string;
  adj: number;
  resp: number;
}

/** 首页虚拟电厂响应情况（用电型）时序点：load 为可调负荷、resp 为响应负荷、remain 为剩余容量，单位均为 kW */
export interface DashboardVppConsumptionResponsePoint {
  time: string;
  load: number;
  resp: number;
  remain: number;
}

/** 筛选下拉选项：value 为过滤取值，count 为当前数据中命中条数 */
export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

/** 预设分档筛选定义：value 为过滤取值，match 判断记录是否落入该档 */
export interface FilterPreset<T> {
  value: string;
  label: string;
  match: (record: T) => boolean;
}

/** 市场交易页筛选后发布需求汇总：totalPower 为交易总量合计（MW，千分位字符串） */
export interface MarketDemandSummary {
  count: number;
  totalPower: string;
}

/** 市场交易页筛选后出清结果汇总：clearingPower/declarePower 为出清/申报总量合计（MW，千分位字符串） */
export interface MarketClearingSummary {
  count: number;
  clearingPower: string;
  declarePower: string;
}

/** 日清分执行度分档：达标不低于 95%，关注 80% 至 95%，偏低低于 80% */
export type DailyClearingRateBand = '全部' | '达标' | '关注' | '偏低';

/** 日清分明细排序方式 */
export type DailyClearingSortKey = 'startTimeDesc' | 'rateAsc' | 'revenueDesc' | 'execPowerDesc';

/** 日清分筛选合计：出清量/执行量/交易收益为千分位字符串，trades 为参与交易次数合计 */
export interface DailyClearingSummary {
  count: number;
  trades: number;
  clearingPower: string;
  execPower: string;
  revenue: string;
  /** 整体执行度：总执行量除以总出清量，保留两位小数 */
  overallRate: string;
  excellentCount: number;
  watchCount: number;
  lowCount: number;
  typeCount: number;
  /** 筛选结果中最近的执行开始时间，无记录时为空 */
  latestStartTime: string | null;
}

/** 日清分对账单交易明细合计 */
export interface DailyClearingTradeSummary {
  count: number;
  energy: string;
  fee: string;
}

/** 日清分逐小时出清功率汇总 */
export interface HourlyPowerSummary {
  peakPower: number;
  peakHour: string;
  controlPower: number;
  activeHours: number;
}

/** 月结算筛选合计：调控电量与各项收益为千分位字符串 */
/** 监测图表纵轴刻度：max 为由数据推导的轴上限，ticks 自上而下排列 */
export interface MonitoringAxisScale {
  max: number;
  ticks: number[];
}

/** 实时监测页筛选后故障告警汇总 */
export interface FilteredAlarmSummary {
  count: number;
  unresolved: number;
  severe: number;
}

/** 能耗监测页筛选后明细汇总：负荷与累计用能为千分位字符串 */
export interface EnergyRecordSummary {
  count: number;
  realtimeLoad: string;
  accumulatedKWh: string;
  warningCount: number;
}

/** 能耗监测页筛选后设备能效汇总 */
export interface EquipmentEfficiencySummary {
  count: number;
  warningCount: number;
  avgHealth: number;
}

/** 发电监测页功率曲线与预估收益汇总 */
export interface GenerationCurveSummary {
  peakPower: number;
  peakHour: string;
  totalRevenue: number;
  peakRevenue: number;
}

/** 逆变器负载率分档：由实时功率占额定功率比例推导 */
export type InverterLoadTier = '正常出力' | '降额运行' | '无出力';

/** 逆变器列表排序方式 */
export type InverterSortKey = 'loadRate' | 'active' | 'daily' | 'rated';

/** 发电监测页筛选后逆变器汇总：activePower 为实时功率合计（kW，千分位字符串） */
export interface InverterFilterSummary {
  count: number;
  abnormal: number;
  normal: number;
  activePower: string;
  /** 筛选后平均负载率（%），无数据时为 0 */
  avgLoadRate: number;
  /** 筛选后降额运行台数 */
  deratedCount: number;
  /** 筛选后无出力台数 */
  stoppedCount: number;
}

/** 逆变器负载率分档计数，筛选下拉与汇总条共用 */
export interface InverterLoadTierCount {
  tier: InverterLoadTier;
  count: number;
}

export interface MonthlySettlementSummary {
  count: number;
  energy: string;
  profit: string;
  bonus: string;
  total: string;
}

/** 电厂侧控制台可切换的电站档案：容量与实时出力单位均为 kW */
export interface PlantConsoleProfile {
  name: string;
  capacityKw: number;
  realtimeOutputKw: number;
  dispatchCode: string;
  gridVoltage: string;
}

/** 电厂侧遥测汇总：负荷率与运行状态由所选电站出力占容量比例推导 */
export interface PlantTelemetrySummary {
  loadRate: number;
  statusLabel: string;
  remainingKw: number;
}

export type PlantMenuGroupId = 'energy_diag' | 'resources' | 'settlement';

/** 电厂侧左侧菜单项：id 与 Dashboard 的 plantSubTab 取值一致 */
export interface PlantMenuItem {
  id: string;
  label: string;
}

/** 应用外壳视角模式：电网侧 / 电厂侧 */
export type PerspectiveMode = 'grid' | 'plant';

/** 电网侧顶栏一级导航页签 */
export type TopTab = 'overview' | 'operation' | 'market' | 'ledger';

/** 运行管理子页签：发电资源监测 / 用电资源管理 */
export type OperationSubTab = 'generation' | 'consumption';

/** 电力市场子页签：统计分析 / 市场发布 / 结算管理 */
export type MarketSubTab = 'stat' | 'publish' | 'settlement';

/** 顶栏导航子菜单项：icon 为图标映射键，iconClassName 为图标配色 */
export interface AppNavSubItem {
  id: OperationSubTab | MarketSubTab;
  label: string;
  icon: string;
  iconClassName: string;
}

/** 顶栏一级导航项：resetRegionOnSelect 表示点击时区域重置为全省 */
export interface AppNavItem {
  id: TopTab;
  label: string;
  icon: string;
  resetRegionOnSelect?: boolean;
  children?: AppNavSubItem[];
}

/** 视角模式选项：ribbonLabel 为状态条中的当前视角说明 */
export interface PerspectiveOption {
  id: PerspectiveMode;
  label: string;
  icon: string;
  ribbonLabel: string;
}

/** 状态条右侧实时指标徽章 */
export interface ShellStatusMetric {
  label: string;
  value: string;
  className: string;
}

/** 隐患台账筛选：级别/状态取值含「全部」哨兵 */
export type HazardLevelFilter = HazardLevel | 'all';
export type HazardStatusFilter = HazardStatus | 'all';

/** 隐患台账筛选后汇总：各级/各状态条数、闭环率与未闭环最近整改期限 */
export interface HazardLedgerSummary {
  filteredCount: number;
  totalCount: number;
  majorCount: number;
  largerCount: number;
  generalCount: number;
  pendingCount: number;
  rectifyingCount: number;
  reviewingCount: number;
  closedCount: number;
  closedRate: number;
  stationCount: number;
  nearestOpenDeadline: string | null;
}

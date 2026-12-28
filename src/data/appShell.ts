import {
  AppNavItem,
  MarketSubTab,
  OperationSubTab,
  PerspectiveMode,
  PerspectiveOption,
  ShellStatusMetric,
  TopTab,
} from '../types';

/** 应用外壳品牌文案：顶栏左侧标题与英文副标题 */
export const APP_BRAND = {
  title: '电力安全隐患监管平台',
  subtitle: 'Power Safety Hazard Supervision Platform',
};

/** 外壳默认状态：视角、一级页签与两个子页签的初始取值 */
export const DEFAULT_PERSPECTIVE: PerspectiveMode = 'grid';
export const DEFAULT_TOP_TAB: TopTab = 'overview';
export const DEFAULT_OPERATION_SUB_TAB: OperationSubTab = 'generation';
export const DEFAULT_MARKET_SUB_TAB: MarketSubTab = 'stat';

/** 电网侧顶栏一级导航与子菜单配置，顶栏按此渲染、页面路径按此推导 */
export const APP_NAV_ITEMS: AppNavItem[] = [
  { id: 'overview', label: '全景概览', icon: 'layoutDashboard', resetRegionOnSelect: true },
  {
    id: 'operation',
    label: '运行管理',
    icon: 'activity',
    children: [
      { id: 'generation', label: '发电资源监测', icon: 'sun', iconClassName: 'text-amber-400' },
      { id: 'consumption', label: '用电资源管理', icon: 'factory', iconClassName: 'text-cyan-400' },
    ],
  },
  {
    id: 'market',
    label: '电力市场',
    icon: 'barChart',
    children: [
      { id: 'stat', label: '统计分析', icon: 'pieChart', iconClassName: 'text-cyan-400' },
      { id: 'publish', label: '市场发布', icon: 'fileText', iconClassName: 'text-amber-400' },
      { id: 'settlement', label: '结算管理', icon: 'dollarSign', iconClassName: 'text-emerald-400' },
    ],
  },
  { id: 'ledger', label: '数据台账', icon: 'database' },
];

/** 视角模式选项：切换按钮文案与状态条当前视角说明共用同一份配置 */
export const PERSPECTIVE_OPTIONS: PerspectiveOption[] = [
  {
    id: 'grid',
    label: '电网侧',
    icon: 'building',
    ribbonLabel: '电网侧 (省级调度与安全监控中心)',
  },
  {
    id: 'plant',
    label: '电厂侧',
    icon: 'factory',
    ribbonLabel: '电厂侧 (发电厂站设备与发包交易中心)',
  },
];

/** 状态条右侧实时指标徽章 */
export const SHELL_STATUS_METRICS: ShellStatusMetric[] = [
  {
    label: '● 电网频率',
    value: '50.01 Hz',
    className: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/80',
  },
  {
    label: '用电负荷',
    value: '8,420 MW',
    className: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/80',
  },
];

/** 按视角取值取选项配置，取不到时回退到电网侧 */
export function findPerspectiveOption(mode: PerspectiveMode): PerspectiveOption {
  return PERSPECTIVE_OPTIONS.find((option) => option.id === mode) || PERSPECTIVE_OPTIONS[0];
}

/**
 * 由当前视角与页签状态推导状态条展示的页面路径：
 * 电厂侧只展示视角名；电网侧拼一级导航，带子菜单时再拼当前子页签。
 */
export function currentPagePath(
  perspectiveMode: PerspectiveMode,
  topTab: TopTab,
  operationSubTab: OperationSubTab,
  marketSubTab: MarketSubTab,
): string {
  const perspective = findPerspectiveOption(perspectiveMode);
  if (perspectiveMode === 'plant') {
    return perspective.label;
  }
  const navItem = APP_NAV_ITEMS.find((item) => item.id === topTab);
  if (!navItem) {
    return perspective.label;
  }
  const subId = topTab === 'operation' ? operationSubTab : topTab === 'market' ? marketSubTab : null;
  const subItem = subId ? navItem.children?.find((child) => child.id === subId) : undefined;
  return subItem
    ? `${perspective.label} / ${navItem.label} / ${subItem.label}`
    : `${perspective.label} / ${navItem.label}`;
}

import type {
  FilterOption,
  HazardItem,
  HazardLedgerSummary,
  HazardLevel,
  HazardLevelFilter,
  HazardStatus,
  HazardStatusFilter,
} from '../types';

/** 隐患级别固定展示顺序（重大→一般），下拉只展示台账中实际出现的级别 */
export const HAZARD_LEVEL_ORDER: HazardLevel[] = ['重大隐患', '较大隐患', '一般隐患'];

/** 整改状态固定展示顺序（待整改→已闭环），下拉只展示台账中实际出现的状态 */
export const HAZARD_STATUS_ORDER: HazardStatus[] = ['待整改', '整改中', '复查验收', '已闭环'];

/** 级别下拉选项：由台账去重带计数，首项为全部级别 */
export function buildHazardLevelOptions(hazards: HazardItem[]): FilterOption[] {
  return [
    { value: 'all', label: '全部级别', count: hazards.length },
    ...HAZARD_LEVEL_ORDER.filter((level) => hazards.some((h) => h.level === level)).map((level) => ({
      value: level,
      label: level,
      count: hazards.filter((h) => h.level === level).length,
    })),
  ];
}

/** 状态下拉选项：由台账去重带计数，首项为全部状态 */
export function buildHazardStatusOptions(hazards: HazardItem[]): FilterOption[] {
  return [
    { value: 'all', label: '全部状态', count: hazards.length },
    ...HAZARD_STATUS_ORDER.filter((status) => hazards.some((h) => h.status === status)).map((status) => ({
      value: status,
      label: status,
      count: hazards.filter((h) => h.status === status).length,
    })),
  ];
}

/** 台账三条件真实过滤：关键字搜标题/编号/变电站/责任人，级别与状态精确匹配 */
export function filterHazards(
  hazards: HazardItem[],
  keyword: string,
  level: HazardLevelFilter,
  status: HazardStatusFilter,
): HazardItem[] {
  const kw = keyword.trim();
  return hazards.filter((h) => {
    const matchKeyword =
      !kw ||
      h.title.includes(kw) ||
      h.code.includes(kw) ||
      h.station.includes(kw) ||
      h.responsiblePerson.includes(kw);
    const matchLevel = level === 'all' || h.level === level;
    const matchStatus = status === 'all' || h.status === status;
    return matchKeyword && matchLevel && matchStatus;
  });
}

/** 筛选后汇总：一次遍历推导各级/各状态条数、闭环率、涉及变电站数与未闭环最近期限 */
export function summarizeHazardLedger(filtered: HazardItem[], totalCount: number): HazardLedgerSummary {
  const summary: HazardLedgerSummary = {
    filteredCount: filtered.length,
    totalCount,
    majorCount: 0,
    largerCount: 0,
    generalCount: 0,
    pendingCount: 0,
    rectifyingCount: 0,
    reviewingCount: 0,
    closedCount: 0,
    closedRate: 0,
    stationCount: 0,
    nearestOpenDeadline: null,
  };
  const stations = new Set<string>();
  for (const h of filtered) {
    if (h.level === '重大隐患') summary.majorCount += 1;
    else if (h.level === '较大隐患') summary.largerCount += 1;
    else summary.generalCount += 1;
    if (h.status === '待整改') summary.pendingCount += 1;
    else if (h.status === '整改中') summary.rectifyingCount += 1;
    else if (h.status === '复查验收') summary.reviewingCount += 1;
    else summary.closedCount += 1;
    stations.add(h.station);
    if (h.status !== '已闭环' && (!summary.nearestOpenDeadline || h.deadline < summary.nearestOpenDeadline)) {
      summary.nearestOpenDeadline = h.deadline;
    }
  }
  summary.stationCount = stations.size;
  summary.closedRate = filtered.length ? Math.round((summary.closedCount / filtered.length) * 100) : 0;
  return summary;
}

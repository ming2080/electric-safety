import React, { useState } from 'react';
import {
  DollarSign, CheckSquare, Search, Filter, RefreshCw, CheckCircle2, FileText, ArrowUpRight, ArrowDownRight, Layers, X, Download
} from 'lucide-react';
import {
  DEFAULT_BILL_ITEM,
  DEFAULT_SETTLEMENT_MONTH,
  MONTHLY_BILL_TRADE_ROWS,
  MONTHLY_OVERVIEW_CARDS,
  MONTHLY_SETTLEMENT_RECORDS,
  SETTLEMENT_MONTH_OPTIONS,
  filterMonthlySettlements,
  getMonthlyStatusOptions,
  getMonthlyTypeOptions,
  summarizeMonthlySettlements
} from '../data/monthlySettlement';
import { FilterSelect } from './FilterSelect';
import type { MonthlySettlementBillItem, MonthlySettlementRecord } from '../types';

interface MonthlySettlementPageProps {
  plantName: string;
  systemDateTime: string;
}

export const MonthlySettlementPage: React.FC<MonthlySettlementPageProps> = ({ plantName, systemDateTime }) => {
  const [settlementMonth, setSettlementMonth] = useState<string>(DEFAULT_SETTLEMENT_MONTH);
  const [statusFilter, setStatusFilter] = useState<string>('全部');
  const [typeFilter, setTypeFilter] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Bill Modal State ("月结算对账单" Matching Screenshot)
  const [isBillModalOpen, setIsBillModalOpen] = useState<boolean>(false);
  const [activeBillItem, setActiveBillItem] = useState<MonthlySettlementBillItem>(DEFAULT_BILL_ITEM);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Settlement detail items sorted descending
  const [settlements, setSettlements] = useState<MonthlySettlementRecord[]>(MONTHLY_SETTLEMENT_RECORDS);

  const handleToggleSelectAll = () => {
    if (selectedIds.length === filteredSettlements.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredSettlements.map(s => s.id));
    }
  };

  const handleToggleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBatchGenerate = () => {
    if (selectedIds.length === 0) {
      showToast('请先勾选需要批量生成的对账条目');
      return;
    }
    setSettlements(settlements.map(s => selectedIds.includes(s.id) && s.status === '待生成' ? { ...s, status: '待确认' } : s));
    showToast(`已成功批量生成选中的 ${selectedIds.length} 个用户结算对账单`);
    setSelectedIds([]);
  };

  const handleBatchSettle = () => {
    if (selectedIds.length === 0) {
      showToast('请先勾选需要批量结算的对账条目');
      return;
    }
    setSettlements(settlements.map(s => selectedIds.includes(s.id) ? { ...s, status: '已结算' } : s));
    showToast(`已成功批量完成选中的 ${selectedIds.length} 个用户账单结算`);
    setSelectedIds([]);
  };

  const handleAction = (item: MonthlySettlementRecord, actionType: string) => {
    if (actionType === 'generate') {
      setSettlements(settlements.map(s => s.id === item.id ? { ...s, status: '待确认' } : s));
      showToast(`已成功为 [${item.name}] 生成月结对账单`);
    } else if (actionType === 'settle') {
      setSettlements(settlements.map(s => s.id === item.id ? { ...s, status: '已结算' } : s));
      showToast(`已成功完成 [${item.name}] 的账单清算与结算付款`);
    } else {
      setActiveBillItem({
        code: item.code,
        name: item.name,
        type: item.type + '用户',
        region: '区域一',
        account: '2399239293929329229',
        bank: '招商银行西宁分行城西支行',
        contact: '张伟鹏',
        phone: '139****8231',
        energy: item.energy + '0 kW/h',
        revenue: item.profit + ' 元',
        bonus: item.bonus + ' 元',
        total: item.total + ' 元 (贰万柒仟玖佰贰拾玖元玖角捌分)',
        period: '2026年10月'
      });
      setIsBillModalOpen(true);
    }
  };

  const filteredSettlements = filterMonthlySettlements(settlements, statusFilter, searchQuery, typeFilter);
  const filteredSummary = summarizeMonthlySettlements(filteredSettlements);

  return (
    <div className="space-y-6 text-xs font-mono text-slate-200 animate-fadeIn relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-cyan-950/95 border border-cyan-400/80 text-cyan-200 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
          <span className="text-sm font-sans font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/30">
            <DollarSign className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-white font-sans">{plantName} — 月结算对账管理中心</h2>
              <span className="text-[11px] text-cyan-400 px-2 py-0.5 bg-cyan-950/80 border border-cyan-800/60 rounded-md">
                财务清算与对账对付
              </span>
            </div>
            <p className="text-slate-400 text-xs mt-1">
              系统时间: {systemDateTime} · 当前结算月份: <span className="text-white font-bold">{settlementMonth}</span> · 账单清算遵从率: <span className="text-emerald-400 font-bold">100%</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => showToast('已刷新月结算对账凭证与财务数据')}
            className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700 font-medium text-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>刷新对账</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: Bill Settlement Overview (6 Cards) */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm font-sans">账单结算概况</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">结算月份:</span>
            <select 
              value={settlementMonth}
              onChange={(e) => setSettlementMonth(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-cyan-300 rounded-lg px-3 py-1 text-xs outline-none focus:border-cyan-400 font-mono"
            >
              {SETTLEMENT_MONTH_OPTIONS.map((month) => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {MONTHLY_OVERVIEW_CARDS.map((card) => (
            <div key={card.label} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
              <div>
                <div className="text-slate-400 text-[11px] mb-1">{card.label}</div>
                <div className={`text-lg font-bold font-sans tabular-nums ${card.valueClass}`}>{card.value} <span className="text-[10px] text-slate-400 font-normal">{card.unit}</span></div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-900 flex items-center justify-between text-[10px]">
                <span className={card.changeDirection === 'up' ? 'text-emerald-400 flex items-center' : 'text-rose-400 flex items-center'}>
                  {card.changeDirection === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />} {card.changeText}
                </span>
                <span className={`font-bold px-1.5 py-0.5 rounded ${card.tagClass}`}>{card.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Bill Settlement Details */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm font-sans">账单结算明细 (按近期记录降序排列)</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleBatchGenerate}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors border border-slate-700 cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>批量生成 ({selectedIds.length})</span>
            </button>
            <button
              onClick={handleBatchSettle}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-medium shadow-md shadow-cyan-900/30 transition-all cursor-pointer"
            >
              <DollarSign className="w-3.5 h-3.5" />
              <span>批量结算 ({selectedIds.length})</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">结算月份:</span>
            <span className="text-cyan-300 font-bold font-mono">{settlementMonth}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">账单状态:</span>
            <FilterSelect
              value={statusFilter}
              onChange={(value) => { setStatusFilter(value); setSelectedIds([]); }}
              options={getMonthlyStatusOptions(settlements)}
              className="bg-slate-900 border border-slate-800 text-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">用户类型:</span>
            <FilterSelect
              value={typeFilter}
              onChange={(value) => { setTypeFilter(value); setSelectedIds([]); }}
              options={getMonthlyTypeOptions(settlements)}
              className="bg-slate-900 border border-slate-800 text-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <div className="relative w-full">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input 
                type="text"
                placeholder="输入用电编号、名称、类型或状态搜索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs outline-none focus:border-cyan-400 font-mono"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => { setStatusFilter('全部'); setTypeFilter('全部'); setSearchQuery(''); setSelectedIds([]); }}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer transition-colors"
            >
              重置
            </button>
            <button 
              onClick={() => showToast('已成功应用对账筛选条件')}
              className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs cursor-pointer font-medium"
            >
              确定
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <th className="p-3 w-10 text-center">
                  <input 
                    type="checkbox" 
                    checked={filteredSettlements.length > 0 && selectedIds.length === filteredSettlements.length}
                    onChange={handleToggleSelectAll}
                    className="accent-cyan-400 cursor-pointer"
                  />
                </th>
                <th className="p-3 font-semibold">序号</th>
                <th className="p-3 font-semibold">用电编号</th>
                <th className="p-3 font-semibold">用户名称</th>
                <th className="p-3 font-semibold">用户类型</th>
                <th className="p-3 font-semibold">本月调控时长 (h)</th>
                <th className="p-3 font-semibold">本月参与市场化交易</th>
                <th className="p-3 font-semibold">调控电量 (kW/h)</th>
                <th className="p-3 font-semibold">调控收益 (元)</th>
                <th className="p-3 font-semibold">奖励收益 (元)</th>
                <th className="p-3 font-semibold">总收益 (元)</th>
                <th className="p-3 font-semibold">账单状态</th>
                <th className="p-3 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredSettlements.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-3 text-center">
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(item.id)}
                      onChange={() => handleToggleSelect(item.id)}
                      className="accent-cyan-400 cursor-pointer"
                    />
                  </td>
                  <td className="p-3 text-slate-400 font-mono">{index + 1}</td>
                  <td className="p-3 text-cyan-400 font-mono font-bold">{item.code}</td>
                  <td className="p-3 font-medium text-white font-sans">{item.name}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                      {item.type}
                    </span>
                  </td>
                  <td className="p-3 text-slate-200 font-mono tabular-nums">{item.hours}h</td>
                  <td className="p-3 text-slate-300 font-mono tabular-nums">{item.trades} 次</td>
                  <td className="p-3 text-amber-300 font-mono tabular-nums font-bold">{item.energy}</td>
                  <td className="p-3 text-slate-200 font-mono tabular-nums">{item.profit}</td>
                  <td className="p-3 text-emerald-300 font-mono tabular-nums">{item.bonus}</td>
                  <td className="p-3 text-cyan-300 font-mono tabular-nums font-bold">{item.total}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                      item.status === '待生成' ? 'bg-indigo-950/60 text-indigo-300 border-indigo-800/80 animate-pulse' :
                      item.status === '待确认' ? 'bg-amber-950/60 text-amber-300 border-amber-800/80' :
                      item.status === '待结算' ? 'bg-rose-950/60 text-rose-300 border-rose-800/80' :
                      'bg-emerald-950/60 text-emerald-300 border-emerald-800/80'
                    }`}>
                      ● {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleAction(item, 'generate')}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[10px] transition-colors border border-slate-700 cursor-pointer"
                      >
                        生成
                      </button>
                      <button
                        onClick={() => handleAction(item, 'settle')}
                        className="px-2 py-1 bg-cyan-950 hover:bg-cyan-900 text-cyan-200 rounded text-[10px] transition-colors border border-cyan-800 cursor-pointer"
                      >
                        结算
                      </button>
                      <button
                        onClick={() => handleAction(item, 'bill')}
                        className="px-2 py-1 bg-amber-950/80 hover:bg-amber-900 text-amber-200 rounded text-[10px] transition-colors border border-amber-800 cursor-pointer font-medium"
                      >
                        账单
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-950 px-4 py-3 rounded-xl border border-slate-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px]">
          <span className="text-slate-400">筛选合计（{filteredSummary.count} 条）</span>
          <span className="text-slate-300">调控电量 <span className="text-amber-300 font-bold font-mono">{filteredSummary.energy}</span> kW/h</span>
          <span className="text-slate-300">调控收益 <span className="text-slate-100 font-bold font-mono">{filteredSummary.profit}</span> 元</span>
          <span className="text-slate-300">奖励收益 <span className="text-emerald-300 font-bold font-mono">{filteredSummary.bonus}</span> 元</span>
          <span className="text-slate-300">总收益 <span className="text-cyan-300 font-bold font-mono">{filteredSummary.total}</span> 元</span>
        </div>
      </div>

      {/* "月结算对账单" Modal (Matching Screenshot) */}
      {isBillModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-500/60 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden animate-scaleIn text-xs flex flex-col max-h-[92vh]">
            {/* Modal Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-sans tracking-wide">月结算对账单</h3>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right font-mono text-[11px] text-slate-400">
                  <div className="tracking-widest font-bold text-cyan-300">2026101600001</div>
                  <div className="text-[9px] text-slate-500">SETTLEMENT BARCODE</div>
                </div>
                <button 
                  onClick={() => setIsBillModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1 font-mono">
              {/* Section 1: 基本情况 */}
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold text-xs uppercase tracking-wider border-l-2 border-cyan-400 pl-2">
                  基本情况 (Basic Information)
                </div>
                <div className="border border-slate-800 rounded-xl overflow-hidden text-[11px]">
                  <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">用户名称</div>
                    <div className="p-2.5 text-white font-medium border-r border-slate-800">{activeBillItem.name}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">用电编号</div>
                    <div className="p-2.5 text-cyan-300 font-mono">{activeBillItem.code}</div>
                  </div>
                  <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">所属区域</div>
                    <div className="p-2.5 text-slate-200 border-r border-slate-800">{activeBillItem.region}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">客户类型</div>
                    <div className="p-2.5 text-slate-200">{activeBillItem.type}</div>
                  </div>
                  <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">收款账户</div>
                    <div className="p-2.5 text-slate-200 font-mono border-r border-slate-800">{activeBillItem.account}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">开户银行</div>
                    <div className="p-2.5 text-slate-200">{activeBillItem.bank}</div>
                  </div>
                  <div className="grid grid-cols-4 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">联系人</div>
                    <div className="p-2.5 text-slate-200 border-r border-slate-800">{activeBillItem.contact}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">联系电话</div>
                    <div className="p-2.5 text-slate-200 font-mono">{activeBillItem.phone}</div>
                  </div>
                </div>
              </div>

              {/* Section 2: 结算费用 */}
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold text-xs uppercase tracking-wider border-l-2 border-cyan-400 pl-2">
                  结算费用摘要 (Settlement Fees Breakdown)
                </div>
                <div className="border border-slate-800 rounded-xl overflow-hidden text-[11px]">
                  <div className="grid grid-cols-2 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">交易电量</div>
                    <div className="p-2.5 text-cyan-300 font-mono font-bold">{activeBillItem.energy}</div>
                  </div>
                  <div className="grid grid-cols-2 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">交易收益</div>
                    <div className="p-2.5 text-slate-200 font-mono">{activeBillItem.revenue}</div>
                  </div>
                  <div className="grid grid-cols-2 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">奖励收益</div>
                    <div className="p-2.5 text-emerald-300 font-mono">{activeBillItem.bonus}</div>
                  </div>
                  <div className="grid grid-cols-2 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">总计收益</div>
                    <div className="p-2.5 text-amber-300 font-mono font-bold">{activeBillItem.total}</div>
                  </div>
                  <div className="grid grid-cols-2 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800">账期 (Billing Period)</div>
                    <div className="p-2.5 text-indigo-300 font-mono font-bold">{activeBillItem.period}</div>
                  </div>
                </div>
              </div>

              {/* Section 3: 交易明细 Table */}
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold text-xs uppercase tracking-wider border-l-2 border-cyan-400 pl-2">
                  交易与电量明细 (Transaction Details)
                </div>
                <div className="overflow-x-auto border border-slate-800 rounded-xl">
                  <table className="w-full text-center text-[11px]">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                        <th className="p-2.5 border-r border-slate-800 font-semibold">合同类型</th>
                        <th className="p-2.5 border-r border-slate-800 font-semibold">合同编号</th>
                        <th className="p-2.5 border-r border-slate-800 font-semibold">执行日期</th>
                        <th className="p-2.5 border-r border-slate-800 font-semibold">执行电量 (kW/h)</th>
                        <th className="p-2.5 border-r border-slate-800 font-semibold">电价 (元/kW/h)</th>
                        <th className="p-2.5 font-semibold">费用 (元)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 bg-slate-950/60">
                      {MONTHLY_BILL_TRADE_ROWS.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-2.5 border-r border-slate-800 text-cyan-300">{row.type}</td>
                          <td className="p-2.5 border-r border-slate-800 font-mono text-slate-300">{row.code}</td>
                          <td className="p-2.5 border-r border-slate-800 font-mono text-slate-400">{row.date}</td>
                          <td className="p-2.5 border-r border-slate-800 font-mono text-amber-300">{row.energy}</td>
                          <td className="p-2.5 border-r border-slate-800 font-mono text-slate-200">{row.price}</td>
                          <td className="p-2.5 font-mono text-emerald-300 font-bold">{row.cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-end shrink-0">
              <button 
                onClick={() => {
                  setIsBillModalOpen(false);
                  showToast(`已成功将 [${activeBillItem.name}] 的月结算对账单导出为 PDF/Excel！`);
                }}
                className="flex items-center gap-2 px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-medium shadow-lg shadow-cyan-900/30 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>立即导出</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import {
  Activity,
  ChevronDown,
  ChevronRight,
  Clock,
  DollarSign,
  Factory,
  FileText,
  Home,
  LineChart,
  PieChart,
  Sliders,
  TrendingUp,
} from 'lucide-react';
import type { PlantConsoleProfile, PlantMenuGroupId, PlantTelemetrySummary } from '../types';
import { PLANT_CONSOLE_PROFILES, formatPlantKw } from '../data/plantConsole';
import {
  PLANT_ENERGY_DIAG_MENU,
  PLANT_RESOURCE_MENU,
  PLANT_SETTLEMENT_MENU,
} from '../data/plantMenu';

interface PlantConsoleSidebarProps {
  selectedPlant: PlantConsoleProfile;
  telemetry: PlantTelemetrySummary;
  plantSubTab: string;
  menuExpanded: Record<PlantMenuGroupId, boolean>;
  onSelectPlant: (name: string) => void;
  onSelectTab: (tabId: string) => void;
  onToggleGroup: (groupId: PlantMenuGroupId) => void;
}

/** 菜单项图标按 id 在组件层映射，数据模块只保留 id 与文案 */
const MENU_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  energy_monitoring: Activity,
  energy_diagnosis: PieChart,
  monthly_settlement: FileText,
  daily_clearing: Clock,
};

/**
 * 电厂侧左侧控制台：电站切换、分组菜单与底部实时遥测卡。
 * 选项与遥测数字均来自电站档案数据模块，切换电站即联动刷新。
 */
export const PlantConsoleSidebar: React.FC<PlantConsoleSidebarProps> = ({
  selectedPlant,
  telemetry,
  plantSubTab,
  menuExpanded,
  onSelectPlant,
  onSelectTab,
  onToggleGroup,
}) => (
  <aside className="w-64 bg-slate-900/95 border-r border-amber-500/30 flex flex-col justify-between shrink-0 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto p-4 backdrop-blur-md shadow-2xl z-30">
    <div className="space-y-4">
      {/* Plant Side Header & Switcher */}
      <div className="bg-slate-950 p-3 rounded-xl border border-amber-500/30 shadow-inner">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400">
            <Factory className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-white">电厂侧控制台</h2>
            <p className="text-[10px] text-amber-400 font-mono">Power Plant Operations</p>
          </div>
        </div>
        <select
          value={selectedPlant.name}
          onChange={(e) => onSelectPlant(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-amber-400 cursor-pointer"
        >
          {PLANT_CONSOLE_PROFILES.map((plant) => (
            <option key={plant.name} value={plant.name}>
              {plant.name} ({plant.capacityKw.toLocaleString('zh-CN')} kW)
            </option>
          ))}
        </select>
      </div>

      {/* Navigation Links List (Matching Screenshot Menu) */}
      <nav className="space-y-1 text-xs">
        {/* 1. 全景概览 */}
        <button
          onClick={() => onSelectTab('overview')}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
            plantSubTab === 'overview'
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Home className="w-4 h-4 text-amber-400" />
            <span>全景概览</span>
          </div>
          {plantSubTab === 'overview' && <ChevronRight className="w-4 h-4" />}
        </button>

        {/* 2. 能耗监测与诊断 Group */}
        <div>
          <button
            onClick={() => onToggleGroup('energy_diag')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 font-bold">
              <LineChart className="w-4 h-4 text-cyan-400" />
              <span>能耗监测与诊断</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuExpanded.energy_diag ? 'rotate-180' : ''}`} />
          </button>

          {menuExpanded.energy_diag && (
            <div className="pl-6 space-y-1 mt-1 border-l border-slate-800 ml-4">
              {PLANT_ENERGY_DIAG_MENU.map((item) => {
                const Icon = MENU_ICONS[item.id] ?? Activity;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center gap-2 text-xs cursor-pointer ${
                      plantSubTab === item.id
                        ? 'bg-amber-500/20 text-amber-300 font-bold border-l-2 border-amber-400'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. 资源监控 Group (Matching Screenshot) */}
        <div className="rounded-xl overflow-hidden">
          <button
            onClick={() => onToggleGroup('resources')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 text-white hover:bg-slate-800/60 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded bg-white flex items-center justify-center text-slate-900 shadow-sm shrink-0">
                <Sliders className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <span className="text-sm font-bold tracking-wide">资源监控</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-300 transition-transform duration-200 ${menuExpanded.resources ? 'rotate-180' : ''}`} />
          </button>

          {menuExpanded.resources && (
            <div className="bg-[#0b2440] py-1.5 space-y-0.5">
              {PLANT_RESOURCE_MENU.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full text-left pl-10 pr-4 py-2 text-[13px] transition-all cursor-pointer block ${
                    plantSubTab === item.id
                      ? 'bg-[#143d6b] text-cyan-300 font-bold border-l-4 border-cyan-400'
                      : 'text-slate-200 hover:text-white hover:bg-[#113459]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 4. 市场化交易 Top-Level */}
        <button
          onClick={() => onSelectTab('market_trading')}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold transition-all cursor-pointer ${
            plantSubTab === 'market_trading'
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>市场化交易</span>
          </div>
          {plantSubTab === 'market_trading' && <ChevronRight className="w-4 h-4" />}
        </button>

        {/* 5. 财务结算 Group */}
        <div>
          <button
            onClick={() => onToggleGroup('settlement')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 font-bold">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <span>财务结算</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuExpanded.settlement ? 'rotate-180' : ''}`} />
          </button>

          {menuExpanded.settlement && (
            <div className="pl-6 space-y-1 mt-1 border-l border-slate-800 ml-4">
              {PLANT_SETTLEMENT_MENU.map((item) => {
                const Icon = MENU_ICONS[item.id] ?? FileText;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center gap-2 text-xs cursor-pointer ${
                      plantSubTab === item.id
                        ? 'bg-amber-500/20 text-amber-300 font-bold border-l-2 border-amber-400'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-amber-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </div>

    {/* Sidebar Bottom Live Telemetry Card：出力与负荷率随所选电站联动 */}
    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-xs mt-4">
      <div className="flex items-center justify-between">
        <span className="text-slate-400">电站运行状态:</span>
        <span className="text-emerald-400 font-bold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          {telemetry.statusLabel}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400">实时发电机组出力:</span>
        <span className="font-mono text-amber-300 font-bold">{formatPlantKw(selectedPlant.realtimeOutputKw)} kW</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400">机组综合负荷率:</span>
        <span className="font-mono text-cyan-300 font-bold">{telemetry.loadRate.toFixed(1)}%</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400">剩余可调容量:</span>
        <span className="font-mono text-slate-200 font-bold">{formatPlantKw(telemetry.remainingKw)} kW</span>
      </div>
    </div>
  </aside>
);

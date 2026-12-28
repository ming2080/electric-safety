import React from 'react';
import {
  Activity,
  BarChart3,
  Building2,
  Database,
  DollarSign,
  Factory,
  FileText,
  LayoutDashboard,
  LogOut,
  PieChart,
  Sun,
  Zap,
} from 'lucide-react';
import {
  AppNavItem,
  AppNavSubItem,
  MarketSubTab,
  OperationSubTab,
  PerspectiveMode,
  TopTab,
  User,
} from '../types';
import { APP_BRAND, APP_NAV_ITEMS, PERSPECTIVE_OPTIONS } from '../data/appShell';

/** 导航与视角配置中的图标键到图标组件的映射 */
const SHELL_ICONS: Record<string, React.FC<{ className?: string }>> = {
  layoutDashboard: LayoutDashboard,
  activity: Activity,
  barChart: BarChart3,
  database: Database,
  sun: Sun,
  factory: Factory,
  pieChart: PieChart,
  fileText: FileText,
  dollarSign: DollarSign,
  building: Building2,
};

interface AppHeaderProps {
  perspectiveMode: PerspectiveMode;
  topTab: TopTab;
  operationSubTab: OperationSubTab;
  marketSubTab: MarketSubTab;
  currentUser: User;
  onSelectNav: (item: AppNavItem) => void;
  onSelectNavSub: (item: AppNavItem, subItem: AppNavSubItem) => void;
  onSelectPerspective: (mode: PerspectiveMode) => void;
  onLogout: () => void;
}

/** 应用顶栏：品牌、电网侧一级导航（含子菜单）、视角切换与用户信息，全部由外壳配置驱动 */
export const AppHeader: React.FC<AppHeaderProps> = ({
  perspectiveMode,
  topTab,
  operationSubTab,
  marketSubTab,
  currentUser,
  onSelectNav,
  onSelectNavSub,
  onSelectPerspective,
  onLogout,
}) => {
  const isSubActive = (item: AppNavItem, subItem: AppNavSubItem) =>
    topTab === item.id &&
    ((item.id === 'operation' && operationSubTab === subItem.id) ||
      (item.id === 'market' && marketSubTab === subItem.id));

  return (
    <header className="h-20 bg-slate-900/95 border-b border-cyan-500/30 px-6 flex items-center justify-between sticky top-0 z-40 backdrop-blur-xl shadow-xl">
      {/* Left Branding & Main Navigation */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider text-white">{APP_BRAND.title}</h1>
            <p className="text-[10px] text-cyan-400">{APP_BRAND.subtitle}</p>
          </div>
        </div>

        {perspectiveMode === 'grid' && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
            {APP_NAV_ITEMS.map((item) => {
              const NavIcon = SHELL_ICONS[item.icon] || LayoutDashboard;
              const button = (
                <button
                  onClick={() => onSelectNav(item)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    topTab === item.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <NavIcon className="w-4 h-4" />
                  <span>{item.children ? `${item.label} ▾` : item.label}</span>
                </button>
              );
              if (!item.children) {
                return <React.Fragment key={item.id}>{button}</React.Fragment>;
              }
              return (
                <div key={item.id} className="relative group">
                  {button}
                  <div className="absolute top-full left-0 mt-1 w-44 bg-slate-900 border border-cyan-500/40 rounded-xl shadow-2xl py-2 hidden group-hover:block z-50 backdrop-blur-md">
                    {item.children.map((subItem) => {
                      const SubIcon = SHELL_ICONS[subItem.icon] || LayoutDashboard;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => onSelectNavSub(item, subItem)}
                          className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center gap-2 transition-colors ${
                            isSubActive(item, subItem)
                              ? 'bg-cyan-950/80 text-cyan-300 border-l-2 border-cyan-400'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <SubIcon className={`w-3.5 h-3.5 ${subItem.iconClassName}`} />
                          <span>{subItem.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        )}
      </div>

      {/* Center/Right Perspective Mode Switcher: 电网侧 vs 电厂侧 */}
      <div className="hidden lg:flex items-center gap-3 bg-slate-950/90 p-1.5 rounded-2xl border border-slate-800 shadow-inner">
        <span className="text-[10px] text-slate-400 font-medium px-2">视角模式:</span>
        {PERSPECTIVE_OPTIONS.map((option) => {
          const OptionIcon = SHELL_ICONS[option.icon] || Building2;
          const active = perspectiveMode === option.id;
          return (
            <button
              key={option.id}
              onClick={() => onSelectPerspective(option.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                active
                  ? option.id === 'grid'
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                    : 'bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.6)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <OptionIcon className="w-3.5 h-3.5" />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* User Info & Logout */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col text-right">
          <span className="text-xs font-bold text-white flex items-center justify-end gap-1">
            <span>{currentUser.name}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              {currentUser.roleLabel}
            </span>
          </span>
          <span className="text-[10px] text-slate-400">{currentUser.department}</span>
        </div>

        <button
          onClick={onLogout}
          className="p-2 rounded-xl bg-slate-950 hover:bg-red-950 text-slate-400 hover:text-red-300 border border-slate-800 transition-colors cursor-pointer"
          title="退出系统"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

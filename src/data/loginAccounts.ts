import { UserRole } from '../types';

/** 演示登录账号：账号名、默认密码与对应角色 */
export interface DemoAccount {
  username: string;
  password: string;
  role: UserRole;
  roleLabel: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { username: 'admin', password: 'admin123', role: 'admin', roleLabel: '管理员' },
  { username: 'supervisor', password: 'admin123', role: 'supervisor', roleLabel: '主管' },
  { username: 'inspector', password: 'admin123', role: 'inspector', roleLabel: '巡检员' },
  { username: 'root', password: 'admin123', role: 'admin', roleLabel: '超级管理员' },
];

/** 登录页默认填充的演示账号 */
export const DEFAULT_DEMO_ACCOUNT: DemoAccount = DEMO_ACCOUNTS[0];

/** 登录失败提示文案 */
export const LOGIN_ERROR_MESSAGE = '用户名或密码错误，请检查输入';

/** 根据账号名查找演示账号，未命中返回 null */
export function findDemoAccount(username: string): DemoAccount | null {
  const normalized = username.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((account) => account.username === normalized) ?? null;
}

/** 校验演示账号与密码，两者都命中才返回账号 */
export function authenticateDemoAccount(username: string, password: string): DemoAccount | null {
  const account = findDemoAccount(username);
  return account && account.password === password ? account : null;
}

/** 输入账号时实时提示将以何种角色登录，未命中返回空串 */
export function getMatchedRoleHint(username: string): string {
  const account = findDemoAccount(username);
  return account ? `将以「${account.roleLabel}」角色登录` : '';
}

/** 演示账号按角色去重计数汇总 */
export function summarizeDemoRoles(): Array<{ roleLabel: string; count: number }> {
  const counts = new Map<string, number>();
  DEMO_ACCOUNTS.forEach((account) => counts.set(account.roleLabel, (counts.get(account.roleLabel) ?? 0) + 1));
  return [...counts.entries()].map(([roleLabel, count]) => ({ roleLabel, count }));
}

/** 账号输入框旁的角色代码提示，由演示账号列表推导 */
export function getRoleCodesHint(): string {
  return `支持角色代码: ${DEMO_ACCOUNTS.map((account) => account.username).join(' / ')}`;
}

/** 忘记密码提示，由默认演示账号密码推导 */
export function getDemoPasswordHint(): string {
  return `测试演示账号默认密码为: ${DEFAULT_DEMO_ACCOUNT.password}`;
}

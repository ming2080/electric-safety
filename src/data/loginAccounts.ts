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
  return DEMO_ACCOUNTS.find((account) => account.username === username) ?? null;
}

/** 账号输入框旁的角色代码提示，由演示账号列表推导 */
export function getRoleCodesHint(): string {
  return `支持角色代码: ${DEMO_ACCOUNTS.map((account) => account.username).join(' / ')}`;
}

/** 忘记密码提示，由默认演示账号密码推导 */
export function getDemoPasswordHint(): string {
  return `测试演示账号默认密码为: ${DEFAULT_DEMO_ACCOUNT.password}`;
}

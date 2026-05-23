'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ArrowRight, Sparkles, GraduationCap, Building2 } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';

type Portal = 'student' | 'publisher';

export default function LoginPage() {
  const router = useRouter();
  const { login: authLogin } = useAuth();
  const [portal, setPortal] = useState<Portal>('student');
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '', email: '', password: '', organization: '', role: 'student',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (data.success) {
        authLogin(data.data);
        const targetPortal = data.data.user.portal || portal;
        router.push(targetPortal === 'student' ? '/student' : '/');
      } else {
        setError(data.message || '登录失败');
      }
    } catch {
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...registerForm, portal }),
      });
      const data = await res.json();
      if (data.success) {
        authLogin(data.data);
        router.push(portal === 'student' ? '/student' : '/');
      } else {
        setError(data.message || '注册失败');
      }
    } catch {
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (email: string) => {
    setLoginForm({ email, password: '123456' });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-[480px] relative overflow-hidden"
        style={{ background: portal === 'student' ? 'linear-gradient(160deg, #1a3a5c 0%, #2F80ED 50%, #27C6A8 100%)' : 'linear-gradient(160deg, #1e3a5f 0%, #0d9488 100%)' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CampusNavigator</span>
            </div>
            <p className="text-white/60 text-sm mt-1">AI 驱动的大学生成长机会导航平台</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold leading-tight mb-6">
              {portal === 'student'
                ? <>发现适合你的<br />成长机会</>
                : <>高效发布<br />校园成长机会</>}
            </h2>
            <p className="text-white/70 text-base leading-relaxed">
              {portal === 'student'
                ? '从科研、竞赛到实习，AI 帮你找到值得投入的下一步。智能匹配、成长规划、材料生成，一站式成长导航。'
                : '帮助老师、实验室负责人、企业招聘方快速发布和管理校园成长机会，触达最匹配的学生。'}
            </p>
            <div className="mt-8 space-y-3">
              {portal === 'student' ? (
                <>
                  {['AI 智能匹配推荐', '成长画像与规划', '一键生成申请材料', '成长资产沉淀'].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-white/80">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </>
              ) : (
                <>
                  {['4步快速发布机会', '报名情况实时追踪', '数据统计与洞察', '智能技能标签匹配'].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-white/80">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
          <p className="text-white/40 text-xs">CampusNavigator &copy; 2025</p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col bg-slate-50">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Portal Toggle */}
            <div className="mb-8">
              <p className="text-sm text-slate-500 mb-3 font-medium">选择登录身份</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPortal('student')}
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${
                    portal === 'student'
                      ? 'border-[#2F80ED] bg-blue-50/50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    portal === 'student' ? 'bg-[#2F80ED]' : 'bg-slate-100'
                  }`}>
                    <GraduationCap className={`w-5 h-5 ${portal === 'student' ? 'text-white' : 'text-slate-400'}`} />
                  </div>
                  <div className="text-left">
                    <p className={`font-semibold text-sm ${portal === 'student' ? 'text-[#2F80ED]' : 'text-slate-700'}`}>学生端</p>
                    <p className="text-xs text-slate-400">发现成长机会</p>
                  </div>
                </button>
                <button
                  onClick={() => setPortal('publisher')}
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${
                    portal === 'publisher'
                      ? 'border-[#0d9488] bg-teal-50/50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    portal === 'publisher' ? 'bg-[#0d9488]' : 'bg-slate-100'
                  }`}>
                    <Building2 className={`w-5 h-5 ${portal === 'publisher' ? 'text-white' : 'text-slate-400'}`} />
                  </div>
                  <div className="text-left">
                    <p className={`font-semibold text-sm ${portal === 'publisher' ? 'text-[#0d9488]' : 'text-slate-700'}`}>发布端</p>
                    <p className="text-xs text-slate-400">发布管理机会</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Title */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">
                {isLogin ? '欢迎回来' : '创建账号'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {isLogin ? `登录${portal === 'student' ? '学生端' : '发布端'}` : `注册${portal === 'student' ? '学生端' : '发布端'}账号`}
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Quick Login */}
            {isLogin && (
              <div className="mb-6 p-4 rounded-2xl bg-white border border-slate-200/80">
                <p className="text-xs text-slate-400 mb-3 font-medium uppercase tracking-wider">快速体验账号</p>
                <div className="space-y-2">
                  {portal === 'student' ? (
                    <>
                      <button onClick={() => quickLogin('li@csu.edu.cn')}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50 transition-colors text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#2F80ED] flex items-center justify-center text-white text-sm font-bold">李</div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">李明</p>
                            <p className="text-xs text-slate-400">li@csu.edu.cn</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-md">学生</span>
                      </button>
                      <button onClick={() => quickLogin('chen@csu.edu.cn')}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50 transition-colors text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#27C6A8] flex items-center justify-center text-white text-sm font-bold">陈</div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">陈思雨</p>
                            <p className="text-xs text-slate-400">chen@csu.edu.cn</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-md">学生</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => quickLogin('zhang@csu.edu.cn')}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-teal-50 transition-colors text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#0d9488] flex items-center justify-center text-white text-sm font-bold">张</div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">张教授</p>
                            <p className="text-xs text-slate-400">zhang@csu.edu.cn</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-md">老师</span>
                      </button>
                      <button onClick={() => quickLogin('wang@company.com')}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-teal-50 transition-colors text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#1e3a5f] flex items-center justify-center text-white text-sm font-bold">王</div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">王经理</p>
                            <p className="text-xs text-slate-400">wang@company.com</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-md">企业</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Login Form */}
            {isLogin && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">邮箱</label>
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm"
                    placeholder="请输入邮箱"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">密码</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm pr-11"
                      placeholder="请输入密码"
                      required
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50"
                  style={{ background: portal === 'student' ? '#2F80ED' : '#0d9488' }}>
                  {loading ? '登录中...' : '登录'}
                </button>
              </form>
            )}

            {/* Register Form */}
            {!isLogin && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">姓名</label>
                  <input type="text" value={registerForm.name}
                    onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm"
                    placeholder="请输入姓名" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">邮箱</label>
                  <input type="email" value={registerForm.email}
                    onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm"
                    placeholder="请输入邮箱" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">密码</label>
                  <input type="password" value={registerForm.password}
                    onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm"
                    placeholder="至少6位" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{portal === 'student' ? '学校' : '单位'}</label>
                  <input type="text" value={registerForm.organization}
                    onChange={(e) => setRegisterForm({ ...registerForm, organization: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm"
                    placeholder={portal === 'student' ? '请输入学校名称' : '请输入单位名称'} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">身份</label>
                  <select value={registerForm.role}
                    onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] transition-all text-sm">
                    {portal === 'student' ? (
                      <option value="student">学生</option>
                    ) : (
                      <>
                        <option value="teacher">老师</option>
                        <option value="lab_leader">实验室负责人</option>
                        <option value="enterprise">企业招聘方</option>
                        <option value="club_leader">社团负责人</option>
                      </>
                    )}
                  </select>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50"
                  style={{ background: portal === 'student' ? '#2F80ED' : '#0d9488' }}>
                  {loading ? '注册中...' : '注册'}
                </button>
              </form>
            )}

            {/* Toggle */}
            <p className="mt-6 text-center text-sm text-slate-500">
              {isLogin ? '还没有账号？' : '已有账号？'}
              <button onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="ml-1 font-semibold hover:underline"
                style={{ color: portal === 'student' ? '#2F80ED' : '#0d9488' }}>
                {isLogin ? '立即注册' : '去登录'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

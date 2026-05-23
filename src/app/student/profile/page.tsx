'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Loader2, Brain, Target, Wrench, BookOpen, TrendingUp, AlertTriangle, ChevronRight, RotateCcw } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';

interface ProfileResult {
  raw_input?: string;
  grade: string;
  major: string;
  skills: string[];
  interests: string[];
  experience: string[];
  goals: string[];
  planning_summary?: string;
  strengths: string[];
  weaknesses: string[];
  availability?: string;
  preferred_opportunity_types?: string[];
  confidence?: number;
}

const descriptionTips = [
  '基本信息：年级、专业方向、每周可投入时间',
  '已有能力：技能、工具、课程基础、作品或证书',
  '经历背景：课程项目、竞赛、科研、社团、志愿、实习',
  '兴趣方向：想探索的行业、技术、学科或活动类型',
  '近期规划：入党、保研、实习、竞赛获奖、评奖评优、提升简历',
  '限制条件：时间压力、短板、希望补足的能力',
];

const exampleDescriptions = [
  {
    title: '科研/竞赛型',
    text: '我是大一计算机专业学生，学过 Python 和一点机器学习，对深度学习、医学图像和 AI 应用感兴趣。参加过课程项目，主要负责数据处理、文档和展示。每周大约能投入 6 小时，希望积累科研或竞赛经历，为之后保研和项目简历做准备。',
  },
  {
    title: '入党/服务型',
    text: '我是大二学生，正在准备入党申请，平时愿意参与志愿服务和学院活动组织。做过班级活动策划，擅长沟通协调、PPT 和现场执行。希望积累服务同学、公益实践和组织活动经历，同时提升自己的责任意识和综合测评材料。',
  },
  {
    title: '实习/就业型',
    text: '我是大三信息管理专业学生，会 SQL、Excel 和基础数据分析，做过一门商业分析课程项目。希望本科阶段找到一段互联网或数据分析相关实习，积累真实业务项目经历，提升简历竞争力。每周可以投入 10 小时左右。',
  },
];

export default function StudentProfilePage() {
  const router = useRouter();
  const { auth } = useAuth();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [result, setResult] = useState<ProfileResult | null>(null);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !auth?.token) return;
    setProfileLoading(true);
    fetch('/api/student/profile', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setResult(data.data);
          setInput(data.data.raw_input || '');
        }
      })
      .catch(() => setError('已保存画像加载失败'))
      .finally(() => setProfileLoading(false));
  }, [mounted, auth?.token]);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/student/profile/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth?.token || ''}`,
        },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.message || '画像分析失败');
      }
    } catch {
      setError('画像分析失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInput('');
    setResult(null);
  };

  if (!mounted) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-medium mb-4">
          <Sparkles className="w-3.5 h-3.5" /> AI 画像分析
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">告诉我们你是谁</h1>
        <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
          用自然语言描述自己，我们会帮你找到最适合的成长机会。
        </p>
      </div>

      {profileLoading && (
        <div className="mb-6 rounded-2xl bg-white border border-slate-200 p-5 text-center text-sm text-slate-500">
          正在读取已保存画像...
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Input Area */}
      {!result && (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-[#2F80ED]" />
                <h2 className="text-sm font-semibold text-slate-900">可以从这些角度描述自己</h2>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {descriptionTips.map((tip) => (
                  <div key={tip} className="rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600">
                    {tip}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#27C6A8]" />
                <h2 className="text-sm font-semibold text-slate-900">优良描述示例</h2>
              </div>
              <div className="space-y-2">
                {exampleDescriptions.map((example) => (
                  <button
                    key={example.title}
                    onClick={() => setInput(example.text)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-left text-xs font-medium text-slate-600 transition-colors hover:border-[#2F80ED]/40 hover:bg-blue-50/50"
                  >
                    {example.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="w-full resize-none text-base text-slate-700 placeholder:text-slate-300 focus:outline-none leading-relaxed"
              placeholder="例如：我是大一学生，学过 Python，对深度学习和医学图像感兴趣，参加过课程项目，擅长写文档和展示，希望积累科研或竞赛经历……"
            />
          </div>
          <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-400">
              {input.length > 0 ? `${input.length} 字` : '自由描述，越详细推荐越精准'}
            </p>
            <button
              onClick={handleAnalyze}
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: loading ? '#94a3b8' : 'linear-gradient(135deg, #2F80ED 0%, #27C6A8 100%)',
                boxShadow: loading ? 'none' : '0 4px 15px rgba(47,128,237,0.3)',
              }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> AI 分析中...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> 开始智能分析
                </>
              )}
            </button>
          </div>
        </div>
        </div>
      )}

      {/* Loading Animation */}
      {loading && (
        <div className="mt-8 flex flex-col items-center justify-center py-12">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2F80ED] to-[#27C6A8] flex items-center justify-center animate-pulse">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <div className="absolute -inset-4 rounded-3xl border-2 border-[#2F80ED]/20 animate-ping" />
          </div>
          <p className="mt-6 text-base font-medium text-slate-600">AI 正在理解你…</p>
          <p className="text-sm text-slate-400 mt-1">分析技能、兴趣与成长目标</p>
        </div>
      )}

      {/* Analysis Result */}
      {result && (
        <div className="space-y-6">
          {/* Success Banner */}
          <div className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-[#2F80ED]/5 to-[#27C6A8]/5 border border-[#2F80ED]/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2F80ED] to-[#27C6A8] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">AI 画像分析完成</p>
                <p className="text-xs text-slate-500 mt-0.5">已识别 {result.skills.length + result.interests.length + result.goals.length} 个关键特征</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                <RotateCcw className="w-3.5 h-3.5" /> 重新分析
              </button>
              <button onClick={() => router.push('/student')}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#2F80ED] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
                去 AI 推荐 <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#27C6A8]" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">规划提炼</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              {result.planning_summary || '暂未形成明确规划'}
            </p>
            {result.preferred_opportunity_types && result.preferred_opportunity_types.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.preferred_opportunity_types.map((type) => (
                  <span key={type} className="px-2.5 py-1 rounded-lg bg-green-50 text-[#27C6A8] text-xs font-medium">
                    {type}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                <Brain className="w-4 h-4 text-slate-500" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">你的原始描述</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">
              {result.raw_input || input || '暂无原始描述'}
            </p>
          </div>

          {/* Result Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Grade & Major */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-[#2F80ED]" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">基本信息</h3>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">年级</span>
                  <span className="text-sm font-medium text-slate-800">{result.grade}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">专业方向</span>
                  <span className="text-sm font-medium text-slate-800">{result.major}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">可投入时间</span>
                  <span className="text-sm font-medium text-slate-800">{result.availability || '未提及'}</span>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-purple-500" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">技能标签</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.skills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-600 text-xs font-medium">{s}</span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Target className="w-4 h-4 text-[#2F80ED]" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">兴趣方向</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.interests.map((i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#2F80ED] text-xs font-medium">{i}</span>
                ))}
              </div>
            </div>

            {/* Goals */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-[#27C6A8]" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">成长目标</h3>
              </div>
              <div className="space-y-1.5">
                {result.goals.map((g) => (
                  <div key={g} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#27C6A8]" />
                    {g}
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">优势</h3>
              </div>
              <div className="space-y-1.5">
                {result.strengths.map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">待提升</h3>
              </div>
              <div className="space-y-1.5">
                {result.weaknesses.map((w) => (
                  <div key={w} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {w}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

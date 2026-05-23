'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search, Filter, ArrowRight, Sparkles, TrendingUp,
  Clock, Users, Zap, BookOpen, Trophy, Briefcase, Heart,
  GraduationCap, Award, HandHeart, X
} from 'lucide-react';

interface Opportunity {
  id: string;
  title: string;
  type: string;
  deadline: string;
  target: string;
  cost: string;
  benefits: string[];
  organization: string;
  createdAt: string;
}

const typeOptions = [
  { value: '科研', icon: BookOpen, color: 'bg-blue-50 text-blue-600' },
  { value: '大创', icon: Zap, color: 'bg-amber-50 text-amber-600' },
  { value: '竞赛', icon: Trophy, color: 'bg-purple-50 text-purple-600' },
  { value: '实习', icon: Briefcase, color: 'bg-green-50 text-green-600' },
  { value: '活动', icon: Users, color: 'bg-pink-50 text-pink-600' },
  { value: '奖学金', icon: Award, color: 'bg-yellow-50 text-yellow-700' },
  { value: '志愿服务', icon: HandHeart, color: 'bg-teal-50 text-teal-600' },
];

const typeLabels: Record<string, string> = {
  research: '科研',
  innovation: '大创',
  competition: '竞赛',
  internship: '实习',
  activity: '活动',
  scholarship: '奖学金',
  volunteer: '志愿服务',
};

export default function StudentHomePage() {
  const [search, setSearch] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('latest');
  const [showFilters, setShowFilters] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [notice, setNotice] = useState('');

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const load = async () => {
      const res = await fetch('/api/opportunities?pageSize=100');
      const data = await res.json();
      if (data.success) {
        setNotice('');
        setOpportunities(mapOpportunities(data.data.list));
      } else {
        setNotice(data.message || '机会列表加载失败');
      }
    };
    load().catch(() => setNotice('机会列表加载失败'));
  }, [mounted]);

  const mapOpportunities = (items: any[]): Opportunity[] => items.map((item) => ({
    id: item.id,
    title: item.title,
    type: item.type_label || typeLabels[item.type] || item.type,
    deadline: item.deadline || '未设置',
    target: [...(item.grade_fit || []), ...(item.major_fit || [])].join(' / ') || '不限',
    cost: item.cost_label || item.cost_level || '中',
    organization: item.publisher_name || item.organization || '发布单位',
    benefits: item.benefits || [],
    createdAt: item.created_at || '',
  }));

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filtered = opportunities.filter((opp) => {
    if (selectedTypes.length > 0 && !selectedTypes.includes(opp.type)) return false;
    if (search && !opp.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'deadline') return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  if (!mounted) return null;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl mt-6 p-10 md:p-14"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #2F80ED 55%, #27C6A8 100%)' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 left-10 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white/90 text-xs font-medium mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              AI 智能匹配引擎
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
              发现适合你的<br />成长机会
            </h1>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
              从科研、竞赛到实习，AI 帮你找到值得投入的下一步。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/student/profile"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#2F80ED] rounded-xl font-semibold text-sm hover:bg-white/90 transition-all shadow-lg shadow-black/10">
                <Sparkles className="w-4 h-4" /> 开始智能匹配
              </Link>
              <Link href="/student/profile"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 backdrop-blur-sm text-white rounded-xl font-semibold text-sm hover:bg-white/25 transition-all border border-white/20">
                <GraduationCap className="w-4 h-4" /> 完善我的画像
              </Link>
            </div>
          </div>
          {/* Right Visual - AI Illustration */}
          <div className="hidden lg:block relative">
            <div className="w-56 h-56 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div className="text-white text-center">
                <p className="text-2xl font-bold">{opportunities.length}</p>
                <p className="text-white/60 text-xs mt-1">正在开放的机会</p>
              </div>
              <div className="flex gap-2 mt-4">
                {[85, 72, 91].map((v, i) => (
                  <div key={i} className="w-12 bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <div className="h-full bg-white/60 rounded-full" style={{ width: `${v}%` }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-[#27C6A8]/80 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -bottom-3 -left-3 w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="mt-8 space-y-4">
        {/* Search Bar */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20 focus:border-[#2F80ED] text-sm shadow-sm transition-all"
              placeholder="搜索科研、竞赛、大创、实习、奖学金……"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl border text-sm font-medium transition-all ${
              showFilters ? 'bg-[#2F80ED] text-white border-[#2F80ED]' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            <Filter className="w-4 h-4" /> 筛选
          </button>
        </div>

        {/* Type Pills */}
        <div className="flex flex-wrap gap-2">
          {typeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = selectedTypes.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => toggleType(opt.value)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? `${opt.color} shadow-sm ring-1 ring-inset ring-current/10`
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {opt.value}
                {active && <X className="w-3 h-3 ml-0.5" />}
              </button>
            );
          })}
        </div>

        {/* Extended Filters */}
        {showFilters && (
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">截止时间</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20">
                  <option value="">不限</option>
                  <option value="soon">即将截止</option>
                  <option value="week">本周截止</option>
                  <option value="month">本月截止</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">专业方向</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20">
                  <option value="">不限</option>
                  <option value="ai">AI</option>
                  <option value="medical">医学</option>
                  <option value="business">经管</option>
                  <option value="engineering">工科</option>
                  <option value="humanities">人文</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">投入成本</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20">
                  <option value="">不限</option>
                  <option value="low">低</option>
                  <option value="mid">中</option>
                  <option value="high">高</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">收益类型</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2F80ED]/20">
                  <option value="">不限</option>
                  <option value="research">科研经历</option>
                  <option value="project">项目经历</option>
                  <option value="credit">综测加分</option>
                  <option value="cert">证书</option>
                  <option value="intern">实习证明</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Sort & Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            共 <span className="font-semibold text-slate-700">{sorted.length}</span> 个机会
            {notice && <span className="ml-3 text-amber-600">{notice}</span>}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">排序：</span>
            {[
              { key: 'latest', label: '最新发布' },
              { key: 'deadline', label: '即将截止' },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSortBy(opt.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sortBy === opt.key
                    ? 'bg-[#2F80ED]/10 text-[#2F80ED]'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunity Cards */}
      <section className="mt-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((opp) => {
            const typeOpt = typeOptions.find((t) => t.value === opp.type);
            return (
              <div
                key={opp.id}
                className="group relative bg-white rounded-2xl border border-slate-200/80 p-5 hover:shadow-lg hover:shadow-[#2F80ED]/5 hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Type Tag */}
                <div className="flex items-center gap-2 mb-3">
                  {typeOpt && (
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${typeOpt.color}`}>
                      {opp.type}
                    </span>
                  )}
                  <span className="text-xs text-slate-400">{opp.organization}</span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-slate-900 leading-snug mb-3 group-hover:text-[#2F80ED] transition-colors">
                  {opp.title}
                </h3>

                {/* Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    截止 {opp.deadline}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {opp.target}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Zap className="w-3.5 h-3.5 text-slate-400" />
                    投入成本：{opp.cost}
                  </div>
                </div>

                {/* Benefits */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {opp.benefits.map((b) => (
                    <span key={b} className="px-2 py-0.5 rounded-md bg-[#27C6A8]/10 text-[#27C6A8] text-[11px] font-medium">
                      {b}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                  <Link href={`/student/match-report?id=${opp.id}`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#2F80ED] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
                    查看详情 <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-red-50 hover:border-red-200 hover:text-red-400 transition-all text-slate-400">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

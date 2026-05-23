'use client';

import { useState, useEffect } from 'react';
import {
  BookOpen, Trophy, Briefcase, Users, Download, FileText, Sparkles,
  Calendar, ChevronRight, Plus, Star, Award, ExternalLink
} from 'lucide-react';
import { useAuth } from '@/components/auth-provider';

interface GrowthItem {
  id: string;
  type: 'research' | 'competition' | 'project' | 'activity';
  title: string;
  time: string;
  role: string;
  outcome: string;
  skills: string[];
  reusable: string[];
}

const typeConfig = {
  research: { label: '科研经历', icon: BookOpen, color: 'bg-blue-500', bg: 'bg-blue-50', text: 'text-blue-600' },
  competition: { label: '竞赛经历', icon: Trophy, color: 'bg-purple-500', bg: 'bg-purple-50', text: 'text-purple-600' },
  project: { label: '项目经历', icon: Briefcase, color: 'bg-green-500', bg: 'bg-green-50', text: 'text-green-600' },
  activity: { label: '活动经历', icon: Users, color: 'bg-amber-500', bg: 'bg-amber-50', text: 'text-amber-600' },
};

type FilterType = 'all' | 'research' | 'competition' | 'project' | 'activity';

export default function GrowthPage() {
  const { auth } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<FilterType>('all');
  const [showExport, setShowExport] = useState(false);
  const [items, setItems] = useState<GrowthItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!auth?.token) {
      setLoading(false);
      setNotice('请先登录后查看成长档案');
      return;
    }

    setLoading(true);
    setNotice('');
    fetch('/api/growth', { headers: { Authorization: `Bearer ${auth.token}` } })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          setItems([]);
          setNotice(data.message || '成长档案加载失败');
          return;
        }
        setItems((data.data.list || []).map((item: any) => ({
          id: item.id,
          type: item.type,
          title: item.title,
          time: [item.start_date, item.end_date].filter(Boolean).join(' - ') || '未填写',
          role: item.role || '未填写',
          outcome: item.description || item.achievements?.join('；') || '已保存为成长经历',
          skills: item.skills_gained || [],
          reusable: item.reusable_assets || [],
        })));
      })
      .catch(() => {
        setItems([]);
        setNotice('成长档案加载失败');
      })
      .finally(() => setLoading(false));
  }, [mounted, auth?.token]);

  const filtered = filter === 'all' ? items : items.filter((i) => i.type === filter);

  const stats = {
    total: items.length,
    skills: [...new Set(items.flatMap((i) => i.skills))].length,
    reusable: items.reduce((acc, i) => acc + i.reusable.length, 0),
  };

  const handleExport = async () => {
    if (!auth?.token) return;
    const res = await fetch('/api/growth/export', {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    const data = await res.json();
    if (!data.success) return;
    const blob = new Blob([data.data.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = data.data.filename || 'campusnavigator-growth.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!mounted) return null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#27C6A8]/10 text-[#27C6A8] text-xs font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" /> 成长资产
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">我的成长档案</h1>
          <p className="text-slate-500 text-base">每一段经历，都是你成长的证明</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowExport(!showExport)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <Download className="w-4 h-4" /> 导出
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2F80ED] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
            <Plus className="w-4 h-4" /> 添加经历
          </button>
        </div>
      </div>

      {/* Export Dropdown */}
      {showExport && (
        <div className="mb-6 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-wrap gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition-colors">
            <FileText className="w-4 h-4" /> 导出成长档案
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-50 text-green-600 text-sm font-medium hover:bg-green-100 transition-colors">
            <Award className="w-4 h-4" /> 生成简历素材
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-50 text-purple-600 text-sm font-medium hover:bg-purple-100 transition-colors">
            <Sparkles className="w-4 h-4" /> 生成申请素材
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
          <p className="text-sm text-slate-500 mt-1">成长经历</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-2xl font-bold text-[#2F80ED]">{stats.skills}</p>
          <p className="text-sm text-slate-500 mt-1">掌握技能</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-2xl font-bold text-[#27C6A8]">{stats.reusable}</p>
          <p className="text-sm text-slate-500 mt-1">可复用素材</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8">
        {([
          { key: 'all' as FilterType, label: '全部' },
          ...Object.entries(typeConfig).map(([key, cfg]) => ({
            key: key as FilterType,
            label: cfg.label,
          })),
        ]).map((opt) => (
          <button
            key={opt.key}
            onClick={() => setFilter(opt.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              filter === opt.key
                ? 'bg-[#2F80ED] text-white shadow-sm'
                : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
          正在加载成长档案...
        </div>
      )}

      {/* Timeline */}
      {!loading && (
      <div className="relative">
        {/* Timeline Line */}
        {filtered.length > 0 && <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200" />}

        <div className="space-y-6">
          {filtered.map((item) => {
            const cfg = typeConfig[item.type];
            const Icon = cfg.icon;
            return (
              <div key={item.id} className="relative pl-16">
                {/* Timeline Dot */}
                <div className={`absolute left-4 top-6 w-5 h-5 rounded-full ${cfg.color} flex items-center justify-center ring-4 ring-white z-10`}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Card */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${cfg.bg} ${cfg.text}`}>
                        <Icon className="w-3 h-3" />
                        {cfg.label}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.time}
                      </span>
                    </div>
                    <button className="text-slate-400 hover:text-[#2F80ED] transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>

                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                    <Users className="w-3.5 h-3.5" />
                    角色：{item.role}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 mb-4">
                    <p className="text-sm text-slate-600">
                      <Star className="w-3.5 h-3.5 inline text-amber-400 mr-1" />
                      {item.outcome}
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <p className="text-xs text-slate-400 font-medium mb-2">能力标签</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-md bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Reusable Assets */}
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-2">可复用素材</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.reusable.map((r) => (
                        <span key={r} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#27C6A8]/10 text-[#27C6A8] text-xs font-medium">
                          <FileText className="w-3 h-3" /> {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-slate-300" />
          </div>
          <p className="text-slate-500">{notice || '暂无该类别的成长经历'}</p>
          <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#2F80ED] hover:underline">
            <Plus className="w-3.5 h-3.5" /> 添加经历
          </button>
        </div>
      )}
    </div>
  );
}

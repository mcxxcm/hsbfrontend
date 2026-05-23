'use client';

import { Suspense, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  FileText,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react';

interface OpportunityDetail {
  id: string;
  title: string;
  type: string;
  organization: string;
  contactPerson: string;
  contact: string;
  description: string;
  deadline: string;
  target: string;
  cost: string;
  duration: string;
  participationForm: string;
  activityForm: string;
  skills: string[];
  materials: string[];
  benefits: string[];
  risks: string[];
}

const typeLabels: Record<string, string> = {
  research: '科研',
  innovation: '大创',
  competition: '竞赛',
  internship: '实习',
  activity: '活动',
  scholarship: '奖学金',
  volunteer: '志愿服务',
};

function OpportunityContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [opportunity, setOpportunity] = useState<OpportunityDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setError('缺少机会 ID');
      setLoading(false);
      return;
    }
    fetch(`/api/opportunities/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          setError(data.message || '机会不存在');
          return;
        }
        const item = data.data;
        setOpportunity({
          id: item.id,
          title: item.title,
          type: item.type_label || typeLabels[item.type] || item.type,
          organization: item.publisher_name || '发布单位',
          contactPerson: item.contact_person || '未设置',
          contact: item.contact || '未设置',
          description: item.description || '',
          deadline: item.deadline || '未设置',
          target: [...(item.grade_fit || []), ...(item.major_fit || [])].join(' / ') || '不限',
          cost: item.cost_label || item.cost_level || '中',
          duration: item.duration || '未设置',
          participationForm: item.participation_form || '未设置',
          activityForm: item.activity_form || '未设置',
          skills: item.skills || [],
          materials: item.materials || [],
          benefits: item.benefits || [],
          risks: item.risks || [],
        });
      })
      .catch(() => setError('机会详情加载失败'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center text-sm text-slate-500">正在加载机会详情...</div>;
  }

  if (!opportunity || error) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-sm text-slate-500">{error || '机会不存在'}</p>
        <Link href="/student" className="mt-4 inline-flex text-sm font-medium text-[#2F80ED] hover:underline">
          返回机会广场
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link href="/student" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-[#2F80ED] transition-colors mb-6">
        <ArrowRight className="w-3.5 h-3.5 rotate-180" /> 返回机会广场
      </Link>

      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#2F80ED]/10 flex items-center justify-center">
            <FileText className="w-6 h-6 text-[#2F80ED]" />
          </div>
          <div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-xs font-medium mb-2">
              {opportunity.type}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">{opportunity.title}</h1>
            <p className="text-sm text-slate-500">{opportunity.organization}</p>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-600">{opportunity.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Info icon={<CalendarDays className="w-4 h-4" />} label="报名截止" value={opportunity.deadline} />
        <Info icon={<Target className="w-4 h-4" />} label="适合对象" value={opportunity.target} />
        <Info icon={<Zap className="w-4 h-4" />} label="投入成本" value={opportunity.cost} />
        <Info icon={<Clock className="w-4 h-4" />} label="项目周期" value={opportunity.duration} />
        <Info icon={<Users className="w-4 h-4" />} label="参与形式" value={opportunity.participationForm} />
        <Info icon={<Shield className="w-4 h-4" />} label="活动形式" value={opportunity.activityForm} />
        <Info icon={<Users className="w-4 h-4" />} label="发布者" value={opportunity.contactPerson} />
        <Info icon={<FileText className="w-4 h-4" />} label="联系方式" value={opportunity.contact} />
      </div>

      <Section title="技能要求" icon={<Shield className="w-4 h-4 text-[#2F80ED]" />} items={opportunity.skills} tone="blue" />
      <Section title="材料要求" icon={<FileText className="w-4 h-4 text-slate-500" />} items={opportunity.materials} tone="slate" />
      <Section title="潜在收益" icon={<Sparkles className="w-4 h-4 text-[#27C6A8]" />} items={opportunity.benefits} tone="green" />
      <Section title="风险提示" icon={<Shield className="w-4 h-4 text-amber-500" />} items={opportunity.risks} tone="amber" />

      <div className="flex items-center gap-3 mt-8">
        <Link href={`/student/materials?id=${opportunity.id}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#27C6A8] text-white text-sm font-semibold hover:bg-[#20b090] transition-colors">
          <Zap className="w-4 h-4" /> 生成申请材料
        </Link>
      </div>
    </div>
  );
}

function Info({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white border border-slate-200 p-4">
      <div className="text-slate-400">{icon}</div>
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  items,
  tone,
}: {
  title: string;
  icon: ReactNode;
  items: string[];
  tone: 'blue' | 'green' | 'amber' | 'slate';
}) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-700',
    slate: 'bg-slate-50 text-slate-600',
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h2 className="font-semibold text-slate-900">{title}</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {(items.length ? items : ['未设置']).map((item) => (
          <span key={item} className={`px-3 py-1.5 rounded-xl text-xs font-medium ${colors[tone]}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function OpportunityDetailPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">正在加载机会详情...</div>}>
      <OpportunityContent />
    </Suspense>
  );
}

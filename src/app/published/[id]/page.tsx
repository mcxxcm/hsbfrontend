'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Edit3,
  MapPin,
  Users,
  Eye,
  TrendingUp,
  FileText,
  Shield,
  Sparkles,
  Share2,
  Archive,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

const typeColors: Record<string, string> = {
  科研: 'bg-blue-100 text-blue-700',
  竞赛: 'bg-purple-100 text-purple-700',
  实习: 'bg-green-100 text-green-700',
  大创: 'bg-orange-100 text-orange-700',
  志愿: 'bg-pink-100 text-pink-700',
  活动: 'bg-yellow-100 text-yellow-700',
  社团: 'bg-indigo-100 text-indigo-700',
  奖学金: 'bg-teal-100 text-teal-700',
};

interface OpportunityDetail {
  id: string;
  title: string;
  type: string;
  organization: string;
  status: string;
  description: string;
  targetGrade: string;
  targetMajor: string;
  abilityRequirement: string;
  skillTags: string[];
  materials: string[];
  duration: string;
  deadline: string;
  participationForm: string;
  locationForm: string;
  benefits: string[];
  risks: string[];
  applicants: number;
  views: number;
  conversionRate: string;
}

const statusLabels: Record<string, string> = {
  active: '进行中',
  closed: '已结束',
  archived: '已下架',
  deleted: '已下架',
  draft: '草稿',
};

export default function OpportunityDetailPage() {
  const params = useParams<{ id: string }>();
  const [opportunity, setOpportunity] = useState<OpportunityDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!params?.id) return;
    setLoading(true);
    fetch(`/api/opportunities/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          setError(data.message || '机会不存在');
          return;
        }
        const item = data.data;
        const applicants = item.applicant_count || 0;
        const views = item.view_count || 0;
        setOpportunity({
          id: item.id,
          title: item.title,
          type: item.type_label || item.type,
          organization: item.publisher_name || '发布单位',
          status: statusLabels[item.status] || item.status || '进行中',
          description: item.description || '',
          targetGrade: (item.grade_fit || []).join(' / ') || '不限',
          targetMajor: (item.major_fit || []).join(' / ') || '不限',
          abilityRequirement: (item.skills || []).join('、') || '未设置',
          skillTags: item.skills || [],
          materials: item.materials || [],
          duration: item.duration || '未设置',
          deadline: item.deadline || '未设置',
          participationForm: item.participation_form || '未设置',
          locationForm: item.activity_form || '未设置',
          benefits: item.benefits || [],
          risks: item.risks || [],
          applicants,
          views,
          conversionRate: views > 0 ? `${((applicants / views) * 100).toFixed(1)}%` : '0%',
        });
      })
      .catch(() => setError('机会详情加载失败'))
      .finally(() => setLoading(false));
  }, [params?.id]);

  if (loading) {
    return <div className="py-16 text-center text-sm text-muted-foreground">正在加载机会详情...</div>;
  }

  if (!opportunity || error) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-sm text-muted-foreground">{error || '机会不存在'}</p>
        <Link href="/published" className="text-sm font-medium text-navy-500 hover:underline">返回列表</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back button & actions */}
      <div className="flex items-center justify-between">
        <Link
          href="/published"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          返回列表
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-1.5">
            <Share2 className="h-4 w-4" />
            分享
          </Button>
          <Button variant="outline" className="gap-1.5">
            <Archive className="h-4 w-4" />
            下架
          </Button>
          <Button className="gap-1.5 bg-navy-500 hover:bg-navy-600 text-white">
            <Edit3 className="h-4 w-4" />
            编辑
          </Button>
        </div>
      </div>

      {/* Main content + sidebar */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Header card */}
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-500 text-white">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={`text-xs ${typeColors[opportunity.type] || 'bg-slate-100 text-slate-700'}`}
                    >
                      {opportunity.type}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="gap-1 text-xs bg-teal-50 text-teal-700 border-teal-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                      {opportunity.status}
                    </Badge>
                  </div>
                  <h1 className="text-xl font-semibold text-foreground">
                    {opportunity.title}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {opportunity.organization}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <FileText className="h-4.5 w-4.5 text-navy-500" />
                机会简介
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-foreground/80">
                {opportunity.description}
              </p>
            </CardContent>
          </Card>

          {/* Requirements & Rules */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Shield className="h-4.5 w-4.5 text-navy-500" />
                要求与规则
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Skills */}
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  技能要求
                </p>
                <div className="flex flex-wrap gap-2">
                  {opportunity.skillTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="gap-1 text-xs bg-teal-50 text-teal-700 border-teal-200"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  材料要求
                </p>
                <div className="flex flex-wrap gap-2">
                  {opportunity.materials.map((material) => (
                    <Badge
                      key={material}
                      variant="outline"
                      className="text-xs"
                    >
                      {material}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">项目周期</p>
                    <p className="text-sm font-medium">{opportunity.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                  <CalendarDays className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      报名截止
                    </p>
                    <p className="text-sm font-medium">{opportunity.deadline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      参与形式
                    </p>
                    <p className="text-sm font-medium">
                      {opportunity.participationForm}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      活动形式
                    </p>
                    <p className="text-sm font-medium">
                      {opportunity.locationForm}
                    </p>
                  </div>
                </div>
              </div>

              {/* Target audience */}
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  适合对象
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-navy-50 text-xs text-navy-700">
                    {opportunity.targetGrade}
                  </Badge>
                  <Badge className="bg-navy-50 text-xs text-navy-700">
                    {opportunity.targetMajor}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {opportunity.abilityRequirement}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Growth Value */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Sparkles className="h-4.5 w-4.5 text-teal-500" />
                成长价值
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  潜在收益
                </p>
                <div className="flex flex-wrap gap-2">
                  {opportunity.benefits.map((benefit) => (
                    <Badge
                      key={benefit}
                      className="gap-1 bg-teal-50 text-xs text-teal-700"
                    >
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <p className="mb-2 text-xs font-medium text-amber-600">
                  风险提示
                </p>
                <div className="flex flex-wrap gap-2">
                  {opportunity.risks.map((risk) => (
                    <Badge
                      key={risk}
                      className="gap-1 bg-amber-50 text-xs text-amber-700"
                    >
                      {risk}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Application progress */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">报名进度</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-4xl font-bold tabular-nums text-navy-500">
                  {opportunity.applicants}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">已报名人数</p>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">数据统计</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">浏览人数</span>
                </div>
                <span className="text-sm font-semibold tabular-nums">
                  {opportunity.views}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">报名人数</span>
                </div>
                <span className="text-sm font-semibold tabular-nums">
                  {opportunity.applicants}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">转化率</span>
                </div>
                <span className="text-sm font-semibold tabular-nums text-teal-600">
                  {opportunity.conversionRate}
                </span>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}

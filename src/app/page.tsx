'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, ChevronRight, Clock, FileText, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth-provider';

interface DashboardOpportunity {
  id: string;
  title: string;
  type_label: string;
  deadline?: string;
  status: string;
  applicant_count: number;
  created_at: string;
}

interface DashboardStats {
  avgApplicants: number;
  conversionRate: number;
  upcomingDeadlines: DashboardOpportunity[];
  recentPublications: DashboardOpportunity[];
}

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

const statusLabels: Record<string, string> = {
  active: '进行中',
  closed: '已结束',
  archived: '已下架',
  deleted: '已下架',
  draft: '草稿',
};

const statusColors: Record<string, string> = {
  进行中: 'bg-teal-50 text-teal-700 border-teal-200',
  已结束: 'bg-slate-50 text-slate-500 border-slate-200',
  已下架: 'bg-red-50 text-red-600 border-red-200',
  草稿: 'bg-amber-50 text-amber-700 border-amber-200',
};

export default function DashboardPage() {
  const { auth, user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth?.token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    fetch('/api/statistics/overview', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          setError(data.message || '统计数据加载失败');
          return;
        }
        setStats(data.data);
      })
      .catch(() => setError('统计数据加载失败'))
      .finally(() => setLoading(false));
  }, [auth?.token]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            欢迎回来，{user?.name || '发布者'}。这里展示真实机会数据。
          </p>
        </div>
        <Link href="/publish">
          <Button className="bg-navy-500 hover:bg-navy-600 text-white">
            + 发布新机会
          </Button>
        </Link>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Card className="border-border/50 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">平均报名数</p>
                <p className="mt-2 text-3xl font-bold tabular-nums text-navy-500">
                  {loading ? '-' : stats?.avgApplicants ?? 0}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">每个已发布机会</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-500 text-white">
                <Users className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">报名转化率</p>
                <p className="mt-2 text-3xl font-bold tabular-nums text-teal-600">
                  {loading ? '-' : `${stats?.conversionRate ?? 0}%`}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">浏览人数转化为报名人数</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="col-span-3 border-border/50 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Clock className="h-4.5 w-4.5 text-amber-500" />
                即将截止机会
              </CardTitle>
              <Link href="/published" className="flex items-center gap-1 text-xs font-medium text-teal-500 hover:text-teal-600">
                查看全部 <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {!loading && (stats?.upcomingDeadlines.length || 0) === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">暂无即将截止机会</p>
            )}
            {stats?.upcomingDeadlines.map((item) => (
              <Link
                key={item.id}
                href={`/published/${item.id}`}
                className="group flex items-center gap-4 rounded-xl border border-border/50 p-4 transition-all duration-200 hover:border-teal-200 hover:bg-teal-50/30"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="truncate text-sm font-medium text-foreground group-hover:text-navy-500">
                    {item.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-3">
                    <Badge className={`text-[10px] ${typeColors[item.type_label] || 'bg-slate-100 text-slate-700'}`}>
                      {item.type_label}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <CalendarDays className="h-3 w-3" />
                      截止 {item.deadline || '未设置'}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold tabular-nums text-foreground">{item.applicant_count}</p>
                  <p className="text-[10px] text-muted-foreground">报名</p>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-2 border-border/50 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <FileText className="h-4.5 w-4.5 text-navy-500" />
                最近发布
              </CardTitle>
              <Link href="/published" className="flex items-center gap-1 text-xs font-medium text-teal-500 hover:text-teal-600">
                查看全部 <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {!loading && (stats?.recentPublications.length || 0) === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">暂无发布记录</p>
            )}
            {stats?.recentPublications.map((item) => {
              const status = statusLabels[item.status] || item.status;
              return (
                <Link
                  key={item.id}
                  href={`/published/${item.id}`}
                  className="group flex items-center justify-between rounded-lg border border-border/50 p-3 transition-all duration-200 hover:border-teal-200 hover:bg-teal-50/30"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground group-hover:text-navy-500">
                      {item.title}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <Badge className={`text-[10px] ${typeColors[item.type_label] || 'bg-slate-100 text-slate-700'}`}>
                        {item.type_label}
                      </Badge>
                      <Badge variant="outline" className={`text-[10px] ${statusColors[status] || ''}`}>
                        {status}
                      </Badge>
                    </div>
                  </div>
                  <div className="ml-3 text-right">
                    <p className="text-sm font-semibold tabular-nums text-foreground">{item.applicant_count}</p>
                    <p className="text-[10px] text-muted-foreground">报名</p>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

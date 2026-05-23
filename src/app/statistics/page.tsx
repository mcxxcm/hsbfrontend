'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Eye, FileText, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/components/auth-provider';

interface StatisticsOverview {
  totalOpportunities: number;
  totalApplicants: number;
  totalViews: number;
  avgApplicants: number;
  conversionRate: number;
}

export default function StatisticsPage() {
  const { auth } = useAuth();
  const [data, setData] = useState<StatisticsOverview | null>(null);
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
      .then((result) => {
        if (!result.success) {
          setError(result.message || '统计数据加载失败');
          return;
        }
        setData(result.data);
      })
      .catch(() => setError('统计数据加载失败'))
      .finally(() => setLoading(false));
  }, [auth?.token]);

  const cards = [
    { label: '已发布机会', value: data?.totalOpportunities ?? 0, icon: FileText, color: 'text-navy-500', bg: 'bg-navy-50' },
    { label: '总报名数', value: data?.totalApplicants ?? 0, icon: Users, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: '总浏览数', value: data?.totalViews ?? 0, icon: Eye, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: '报名转化率', value: `${data?.conversionRate ?? 0}%`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">数据统计</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          基于当前 SQLite 数据库中的真实机会、浏览和报名数据统计。
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((item) => (
          <Card key={item.label} className="border-border/50 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                  <p className={`mt-2 text-3xl font-bold tabular-nums ${item.color}`}>
                    {loading ? '-' : item.value}
                  </p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bg}`}>
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <BarChart3 className="h-4.5 w-4.5 text-navy-500" />
            核心指标
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-navy-50 p-5">
              <p className="text-xs font-medium text-navy-500">平均报名数</p>
              <p className="mt-2 text-3xl font-bold tabular-nums text-navy-500">
                {loading ? '-' : data?.avgApplicants ?? 0}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">每个机会的平均报名人数</p>
            </div>
            <div className="rounded-xl bg-teal-50 p-5">
              <p className="text-xs font-medium text-teal-600">报名转化率</p>
              <p className="mt-2 text-3xl font-bold tabular-nums text-teal-600">
                {loading ? '-' : `${data?.conversionRate ?? 0}%`}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">报名人数 / 浏览人数</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

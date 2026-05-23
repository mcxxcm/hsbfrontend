'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Filter,
  MoreHorizontal,
  Edit3,
  Eye,
  Trash2,
  Archive,
  LayoutGrid,
  List,
  Plus,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth } from '@/components/auth-provider';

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

const statusStyles: Record<string, { bg: string; dot: string }> = {
  进行中: { bg: 'bg-teal-50 text-teal-700', dot: 'bg-teal-500' },
  已结束: { bg: 'bg-slate-50 text-slate-500', dot: 'bg-slate-400' },
  已下架: { bg: 'bg-red-50 text-red-600', dot: 'bg-red-500' },
};

interface PublishedOpportunity {
  id: string;
  title: string;
  type: string;
  deadline: string;
  status: string;
  applicants: number;
}

const statusLabels: Record<string, string> = {
  active: '进行中',
  closed: '已结束',
  archived: '已下架',
  deleted: '已下架',
  draft: '草稿',
};

export default function PublishedPage() {
  const { auth } = useAuth();
  const [viewMode, setViewMode] = useState<'card' | 'table'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [items, setItems] = useState<PublishedOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth?.token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    fetch('/api/opportunities?mine=1&status=all&pageSize=100', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          setError(data.message || '加载失败');
          return;
        }
        setItems((data.data.list || []).map((item: any) => ({
          id: item.id,
          title: item.title,
          type: item.type_label || item.type,
          deadline: item.deadline || '未设置',
          status: statusLabels[item.status] || item.status || '进行中',
          applicants: item.applicant_count || 0,
        })));
      })
      .catch(() => setError('已发布机会加载失败'))
      .finally(() => setLoading(false));
  }, [auth?.token]);

  const filteredData = items.filter((item) => {
    const matchSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchType = typeFilter === 'all' || item.type === typeFilter;
    const matchStatus =
      statusFilter === 'all' || item.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            已发布机会管理
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            管理所有已发布的成长机会，支持编辑、下架和查看详情
          </p>
        </div>
        <Link href="/publish">
          <Button className="gap-1.5 bg-navy-500 hover:bg-navy-600 text-white">
            <Plus className="h-4 w-4" />
            发布新机会
          </Button>
        </Link>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索机会名称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="h-10 w-36">
            <SelectValue placeholder="类型筛选" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部类型</SelectItem>
            <SelectItem value="科研">科研</SelectItem>
            <SelectItem value="大创">大创</SelectItem>
            <SelectItem value="竞赛">竞赛</SelectItem>
            <SelectItem value="实习">实习</SelectItem>
            <SelectItem value="活动">活动</SelectItem>
            <SelectItem value="志愿">志愿</SelectItem>
            <SelectItem value="社团">社团</SelectItem>
            <SelectItem value="奖学金">奖学金</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-10 w-36">
            <SelectValue placeholder="状态筛选" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="进行中">进行中</SelectItem>
            <SelectItem value="已结束">已结束</SelectItem>
            <SelectItem value="已下架">已下架</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex items-center gap-1 rounded-lg border border-border p-0.5">
          <button
            onClick={() => setViewMode('table')}
            className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
              viewMode === 'table'
                ? 'bg-navy-500 text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
              viewMode === 'card'
                ? 'bg-navy-500 text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Table view */}
      {viewMode === 'table' && (
        <Card className="border-border/50 shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold">标题</TableHead>
                <TableHead className="font-semibold w-24">类型</TableHead>
                <TableHead className="font-semibold w-32">截止时间</TableHead>
                <TableHead className="font-semibold w-24">状态</TableHead>
                <TableHead className="font-semibold w-28 text-center">
                  报名人数
                </TableHead>
                <TableHead className="font-semibold w-16 text-center">
                  操作
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                    正在加载已发布机会...
                  </TableCell>
                </TableRow>
              )}
              {filteredData.map((item) => {
                const statusStyle = statusStyles[item.status] || statusStyles['进行中'];
                return (
                  <TableRow
                    key={item.id}
                    className="group transition-colors hover:bg-teal-50/30"
                  >
                    <TableCell>
                      <Link
                        href={`/published/${item.id}`}
                        className="font-medium text-foreground hover:text-navy-500 transition-colors"
                      >
                        {item.title}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`text-xs ${typeColors[item.type] || 'bg-slate-100 text-slate-700'}`}
                      >
                        {item.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {item.deadline}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`gap-1 text-xs ${statusStyle.bg}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                        />
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-semibold tabular-nums">
                        {item.applicants}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/published/${item.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              查看详情
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit3 className="mr-2 h-4 w-4" />
                            编辑
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Archive className="mr-2 h-4 w-4" />
                            下架
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            删除
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Card view */}
      {viewMode === 'card' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <Card className="border-border/50 shadow-sm sm:col-span-2 lg:col-span-3">
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                正在加载已发布机会...
              </CardContent>
            </Card>
          )}
          {filteredData.map((item) => {
            const statusStyle = statusStyles[item.status] || statusStyles['进行中'];
            return (
              <Card
                key={item.id}
                className="group border-border/50 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-teal-200"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <Badge
                      className={`text-xs ${typeColors[item.type] || 'bg-slate-100 text-slate-700'}`}
                    >
                      {item.type}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/published/${item.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            查看详情
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit3 className="mr-2 h-4 w-4" />
                          编辑
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Archive className="mr-2 h-4 w-4" />
                          下架
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          删除
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <Link href={`/published/${item.id}`}>
                    <h3 className="mt-3 text-sm font-semibold text-foreground group-hover:text-navy-500 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                  </Link>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>截止 {item.deadline}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${statusStyle.bg}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                      />
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3">
                    <span className="text-xs text-muted-foreground">
                      报名人数
                    </span>
                    <span className="text-lg font-bold tabular-nums text-foreground">
                      {item.applicants}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Empty state */}
      {!loading && filteredData.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <Filter className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">
            没有找到匹配的机会
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            尝试调整筛选条件或搜索关键词
          </p>
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, ChevronRight, Clock, Loader2, Sparkles, Star, Users, Zap } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';

interface Recommendation {
  id: string;
  title: string;
  type: string;
  rating: number;
  level: string;
  reasons: string[];
  benefits: string[];
  risks: string[];
  suggestions: string[];
  materials: string[];
  duration: string;
  organization: string;
}

const riskColors = {
  low: { bg: 'bg-green-50', text: 'text-green-600' },
  medium: { bg: 'bg-amber-50', text: 'text-amber-600' },
  high: { bg: 'bg-red-50', text: 'text-red-600' },
};

function StarRating({ rating }: { rating: number }) {
  const safeRating = Math.max(1, Math.min(5, Math.round(rating || 1)));
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`w-4 h-4 ${i <= safeRating ? 'fill-[#2F80ED] text-[#2F80ED]' : 'text-slate-200'}`} />
      ))}
      <span className="ml-1.5 text-sm font-bold text-[#2F80ED]">{safeRating}</span>
    </div>
  );
}

function riskLevel(rating: number): keyof typeof riskColors {
  if (rating >= 4) return 'low';
  if (rating >= 3) return 'medium';
  return 'high';
}

export default function RecommendationsPage() {
  const { auth } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [items, setItems] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [loadedFromCache, setLoadedFromCache] = useState(false);
  const [lastGeneratedAt, setLastGeneratedAt] = useState('');

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!auth?.token) {
      setNotice('请先登录后查看 AI 推荐');
      return;
    }

    const cacheKey = `campus_match_cache_${auth.user.email}`;
    const cached = localStorage.getItem(cacheKey);
    if (!cached) {
      setNotice('点击下方按钮后，AI 会根据你已保存的画像生成推荐。');
      return;
    }

    try {
      const parsed = JSON.parse(cached) as { items: Recommendation[]; generatedAt: string };
      setItems(parsed.items || []);
      setLastGeneratedAt(parsed.generatedAt || '');
      setLoadedFromCache(true);
      setNotice('');
    } catch {
      localStorage.removeItem(cacheKey);
      setNotice('点击下方按钮后，AI 会根据你已保存的画像生成推荐。');
    }
  }, [mounted, auth?.token, auth?.user.email]);

  const saveCache = (nextItems: Recommendation[]) => {
    if (!auth?.user.email) return;
    const generatedAt = new Date().toLocaleString('zh-CN');
    localStorage.setItem(`campus_match_cache_${auth.user.email}`, JSON.stringify({
      items: nextItems,
      generatedAt,
    }));
    setLastGeneratedAt(generatedAt);
    setLoadedFromCache(false);
  };

  const generateRecommendations = async () => {
    if (!auth?.token) {
      setNotice('请先登录后查看 AI 推荐');
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    setLoading(true);
    setNotice('');
    try {
      const res = await fetch('/api/match?pageSize=20', {
        headers: { Authorization: `Bearer ${auth.token}` },
        signal: controller.signal,
      });
      const data = await res.json();
      if (!data.success) {
        setNotice(data.message || '暂时无法生成推荐');
        return;
      }

      const nextItems = (data.data.list || []).map((item: any) => ({
          id: item.id,
          title: item.title,
          type: item.type_label || item.type,
          rating: Number(item.rating || 1),
          level: item.level || '可尝试',
          reasons: item.match_reasons || [],
          benefits: item.benefits || [],
          risks: item.risk_warnings || item.risks || [],
          suggestions: item.suggestions || [],
          materials: item.material_checklist || item.materials || [],
          duration: item.duration || '未设置',
          organization: item.publisher_name || '发布单位',
        }));
      setItems(nextItems);
      saveCache(nextItems);
      if (nextItems.length === 0) setNotice('暂时没有可推荐的机会');
    } catch (error) {
      setNotice(error instanceof DOMException && error.name === 'AbortError'
        ? 'AI 推荐生成超时，请稍后再试。你仍可以继续查看已缓存结果。'
        : 'AI 推荐加载失败，请稍后重试');
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2F80ED]/10 text-[#2F80ED] text-xs font-medium mb-4">
          <Sparkles className="w-3.5 h-3.5" /> AI 智能推荐
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">最适合你的机会</h1>
        <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
          这里仅展示基于你的真实画像和后端机会数据生成的推荐。
        </p>
        {lastGeneratedAt && (
          <p className="mt-2 text-xs text-slate-400">
            {loadedFromCache ? '已加载本地缓存' : '已生成'}：{lastGeneratedAt}
          </p>
        )}
      </div>

      <div className="mb-6 flex justify-center">
        <button
          onClick={generateRecommendations}
          disabled={loading}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2F80ED] text-white text-sm font-semibold hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> 正在生成推荐...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> 生成 / 更新 AI 推荐
            </>
          )}
        </button>
      </div>

      {notice && (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
          <Sparkles className="w-10 h-10 mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500 mb-4">{notice}</p>
          <Link href="/student/profile"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2F80ED] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
            完善画像 <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {items.length > 0 && (
        <div className="space-y-4">
          {items.map((rec, index) => {
            const rc = riskColors[riskLevel(rec.rating)];
            const isExpanded = expandedId === rec.id;

            return (
              <div key={rec.id} className="relative bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-md">
                {index === 0 && (
                  <div className="absolute -top-3 left-6">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#2F80ED] to-[#27C6A8] text-white text-xs font-bold shadow-lg shadow-[#2F80ED]/20">
                      <Star className="w-3 h-3 fill-white" /> 优先推荐
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 text-center">
                      <div className="w-28 rounded-2xl bg-slate-50 p-3">
                        <StarRating rating={rec.rating} />
                        <p className="text-[10px] text-slate-400 font-medium mt-1">匹配等级</p>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-xs font-medium">{rec.type}</span>
                        <span className="text-xs text-slate-400">{rec.organization}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{rec.title}</h3>

                      <div className="p-3 rounded-xl bg-slate-50 mb-3">
                        <div className="flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-[#2F80ED] mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {rec.reasons[0] || '后端暂未返回推荐解释。'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {(rec.benefits.length ? rec.benefits : ['暂无收益标签']).map((benefit) => (
                          <span key={benefit} className="px-2 py-0.5 rounded-md bg-[#27C6A8]/10 text-[#27C6A8] text-xs font-medium">
                            {benefit}
                          </span>
                        ))}
                      </div>

                      {isExpanded && (
                        <div className="space-y-3 mt-4 pt-4 border-t border-slate-100">
                          <div className="flex items-start gap-2 text-sm">
                            <AlertTriangle className={`w-4 h-4 ${rc.text} mt-0.5`} />
                            <span className="text-slate-500">风险：</span>
                            <span className={`${rc.text} font-medium`}>
                              {rec.risks[0] || '后端暂未返回风险提示'}
                            </span>
                            <span className={`ml-auto px-2 py-0.5 rounded-md text-xs font-medium ${rc.bg} ${rc.text}`}>
                              {rec.level}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-slate-400" />
                            <span className="text-slate-500">项目周期：</span>
                            <span className="text-slate-700">{rec.duration}</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm">
                            <Users className="w-4 h-4 text-slate-400 mt-0.5" />
                            <span className="text-slate-500">建议：</span>
                            <span className="text-slate-700">{rec.suggestions[0] || '暂无建议'}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mt-4">
                        <Link href={`/student/match-report?id=${rec.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2F80ED] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
                          查看机会详情 <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link href={`/student/materials?id=${rec.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#27C6A8] text-white text-sm font-medium hover:bg-[#20b090] transition-colors">
                          <Zap className="w-3.5 h-3.5" /> 生成申请材料
                        </Link>
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                          className="px-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-500 hover:bg-slate-50 transition-colors"
                        >
                          {isExpanded ? '收起' : '展开详情'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link href="/student/profile"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <ArrowRight className="w-4 h-4" /> 重新完善画像，获取更精准推荐
        </Link>
      </div>
    </div>
  );
}

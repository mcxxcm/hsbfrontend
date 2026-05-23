'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, Loader2, FileText, Copy, Check, ArrowRight, Zap, Download, ChevronRight } from 'lucide-react';

interface GeneratedMaterial {
  title: string;
  content: string;
}

function MaterialsContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '1';
  const [mounted, setMounted] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const [materials] = useState<GeneratedMaterial[]>([
    {
      title: '申请理由',
      content: `尊敬的导师：

您好！我是计算机科学与技术专业大一学生李明，对贵实验室的 AI 医学图像分割项目充满热情，特此申请加入。

我具备扎实的 Python 编程基础，在课程项目中独立完成了多个数据分析与可视化的实践任务。同时，我对深度学习和医学图像领域有着浓厚的兴趣，已开始自学相关基础知识。

我的文档撰写和展示表达能力较强，曾在课程汇报中获得优秀评价。我相信这些能力可以帮助团队高效完成项目文档和成果展示工作。

虽然我在深度学习方面还需进一步学习，但我愿意投入额外时间补充知识，并期望从文档和展示角色入手，逐步参与核心算法研究。

期待能有机会加入您的团队！

此致
敬礼
李明`,
    },
    {
      title: '个人简介',
      content: `李明，中南大学计算机科学与技术专业大一学生。

编程技能：熟练掌握 Python，有数据分析与可视化实践经验。
兴趣方向：深度学习、医学图像处理、自然语言处理。
核心优势：
- 编程基础扎实，学习能力强
- 文档撰写与展示表达能力突出
- 对 AI 与医学交叉领域有浓厚兴趣

成长目标：积累科研经历，掌握深度学习核心技术，期望在本科阶段参与有意义的科研项目并产出成果。`,
    },
    {
      title: '项目经历描述',
      content: `【Python 数据分析课程项目】
时间：2025年3月 - 2025年5月
角色：独立开发者
内容：使用 Python 对某电商平台的销售数据进行分析与可视化，运用 Pandas、Matplotlib 完成数据清洗、统计分析和图表生成。
成果：项目报告获课程优秀评价，数据可视化方案被推荐为班级示范案例。
技能应用：Python / Pandas / Matplotlib / 数据分析 / 报告撰写`,
    },
    {
      title: '每周投入说明',
      content: `本人目前课程安排较为灵活，可保证以下时间投入：

- 周一至周五：每日 2-3 小时（晚间为主）
- 周末：每日 4-5 小时
- 每周总计：约 12-15 小时

在项目关键节点（如论文截止前），可适当增加投入时间。同时，我计划在暑假期间全职参与项目，确保连续性和深度投入。`,
    },
  ]);

  useEffect(() => { setMounted(true); }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 3000));
    setGenerating(true);
    setGenerated(true);
    setGenerating(false);
  };

  const handleCopy = async (text: string, title: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(title);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!mounted) return null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link href="/student/recommendations" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-[#2F80ED] transition-colors mb-4">
          <ArrowRight className="w-3.5 h-3.5 rotate-180" /> 返回推荐列表
        </Link>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2F80ED] to-[#27C6A8] flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">准备你的申请材料</h1>
            <p className="text-sm text-slate-500 mt-0.5">AI 已根据你的画像和目标机会生成以下材料</p>
          </div>
        </div>
      </div>

      {!generated ? (
        <div className="flex flex-col items-center justify-center py-16">
          {/* Material Checklist */}
          <div className="w-full max-w-md mb-10 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4">将为你生成以下材料：</h3>
            <div className="space-y-3">
              {materials.map((m, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 h-6 rounded-lg bg-[#2F80ED]/10 flex items-center justify-center">
                    <FileText className="w-3.5 h-3.5 text-[#2F80ED]" />
                  </div>
                  {m.title}
                </div>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 disabled:opacity-50"
            style={{
              background: 'linear-gradient(135deg, #2F80ED 0%, #27C6A8 100%)',
              boxShadow: generating ? 'none' : '0 4px 20px rgba(47,128,237,0.3)',
            }}
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> AI 生成中...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> AI 生成初稿
              </>
            )}
          </button>

          {generating && (
            <div className="mt-8 flex flex-col items-center">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-[#2F80ED] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
              <p className="text-sm text-slate-400 mt-3">正在生成申请理由、个人简介…</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Material Tabs & Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-slate-100 overflow-x-auto">
                {materials.map((m, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === i
                        ? 'text-[#2F80ED] border-b-2 border-[#2F80ED] bg-[#2F80ED]/5'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    {m.title}
                  </button>
                ))}
              </div>
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">{materials[activeTab].title}</h3>
                  <button
                    onClick={() => handleCopy(materials[activeTab].content, materials[activeTab].title)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500 hover:bg-slate-50 transition-colors"
                  >
                    {copied === materials[activeTab].title ? (
                      <><Check className="w-3 h-3 text-green-500" /> 已复制</>
                    ) : (
                      <><Copy className="w-3 h-3" /> 复制</>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-sans bg-slate-50 p-5 rounded-xl">
                  {materials[activeTab].content}
                </pre>
              </div>
            </div>
          </div>

          {/* Right: Preview & Actions */}
          <div className="lg:col-span-2 space-y-4">
            {/* Quick Actions */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#2F80ED]/5 to-[#27C6A8]/5 border border-[#2F80ED]/10">
              <h3 className="font-semibold text-slate-900 text-sm mb-3">快捷操作</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 hover:border-[#2F80ED] transition-colors">
                  <Copy className="w-4 h-4 text-slate-400" /> 复制全部材料
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 hover:border-[#2F80ED] transition-colors">
                  <Download className="w-4 h-4 text-slate-400" /> 导出为文档
                </button>
              </div>
            </div>

            {/* Material Stats */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-900 text-sm mb-3">生成概况</h3>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">生成材料数</span>
                  <span className="font-semibold text-slate-800">{materials.length} 份</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">总字数</span>
                  <span className="font-semibold text-slate-800">{materials.reduce((acc, m) => acc + m.content.length, 0)} 字</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">目标机会</span>
                  <span className="font-semibold text-[#2F80ED]">AI 医学图像分割</span>
                </div>
              </div>
            </div>

            {/* Next Step */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-900 text-sm mb-2">下一步</h3>
              <p className="text-xs text-slate-400 mb-3">完善材料后，可以去成长档案记录这次申请</p>
              <Link href="/student/growth"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2F80ED] hover:underline">
                前往成长档案 <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MaterialsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 rounded-full border-2 border-[#2F80ED] border-t-transparent animate-spin" />
      </div>
    }>
      <MaterialsContent />
    </Suspense>
  );
}

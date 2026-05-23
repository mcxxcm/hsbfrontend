'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronRight,
  ChevronLeft,
  Check,
  Plus,
  X,
  Sparkles,
  FileText,
  Shield,
  Eye,
  Save,
  Send,
  Search,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/components/auth-provider';

const opportunityTypes = [
  '科研',
  '大创',
  '竞赛',
  '实习',
  '活动',
  '志愿',
  '社团',
  '奖学金',
];

const gradeOptions = ['不限', '大一', '大二', '大三', '大四', '硕士生', '博士生'];

const materialOptions = [
  '简历',
  '申请表',
  '成绩单',
  '项目计划书',
  '作品集',
  '推荐信',
];

const benefitOptions = [
  '科研经历',
  '项目经历',
  '综测加分',
  '证书',
  '实习证明',
];

const riskOptions = [
  '时间投入较大',
  '竞争激烈',
  '需要面试',
  '需要持续参与',
  '可能需要出差',
];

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

const steps = [
  { number: 1, title: '基础信息', icon: FileText },
  { number: 2, title: '要求与规则', icon: Shield },
  { number: 3, title: '成长价值', icon: Sparkles },
  { number: 4, title: '确认发布', icon: Eye },
];

interface FormData {
  name: string;
  type: string;
  organization: string;
  contactPerson: string;
  contact: string;
  description: string;
  targetGrade: string[];
  targetMajor: string;
  skillTags: string[];
  materials: string[];
  duration: string;
  deadline: string;
  participationForm: string;
  locationForm: string;
  benefits: string[];
  risks: string[];
}

export default function PublishPage() {
  const router = useRouter();
  const { auth } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [skillSearch, setSkillSearch] = useState('');
  const [skillLibrary, setSkillLibrary] = useState<Record<string, string[]>>({});
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);
  const skillInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    type: '',
    organization: '',
    contactPerson: '',
    contact: '',
    description: '',
    targetGrade: [],
    targetMajor: '',
    skillTags: [],
    materials: [],
    duration: '',
    deadline: '',
    participationForm: '',
    locationForm: '',
    benefits: [],
    risks: [],
  });

  useEffect(() => {
    if (!auth?.user) return;
    setFormData((current) => ({
      ...current,
      organization: current.organization || auth.user.organization || '',
      contactPerson: current.contactPerson || auth.user.publisher_default_name || auth.user.name || '',
      contact: current.contact || auth.user.contact || '',
    }));
  }, [auth?.user]);

  // Fetch skill library on mount
  useEffect(() => {
    fetch('/api/skills')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSkillLibrary(data.data);
        }
      })
      .catch(() => {
        // Fallback to empty library
      });
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        skillInputRef.current &&
        !skillInputRef.current.contains(e.target as Node)
      ) {
        setShowSkillDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const updateField = <K extends keyof FormData>(
    field: K,
    value: FormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addSkillTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !formData.skillTags.includes(trimmed)) {
      updateField('skillTags', [...formData.skillTags, trimmed]);
    }
    setSkillInput('');
    setSkillSearch('');
  };

  const removeSkillTag = (tag: string) => {
    updateField(
      'skillTags',
      formData.skillTags.filter((t) => t !== tag)
    );
  };

  const toggleMaterial = (material: string) => {
    updateField(
      'materials',
      formData.materials.includes(material)
        ? formData.materials.filter((m) => m !== material)
        : [...formData.materials, material]
    );
  };

  const toggleBenefit = (benefit: string) => {
    updateField(
      'benefits',
      formData.benefits.includes(benefit)
        ? formData.benefits.filter((b) => b !== benefit)
        : [...formData.benefits, benefit]
    );
  };

  const toggleRisk = (risk: string) => {
    updateField(
      'risks',
      formData.risks.includes(risk)
        ? formData.risks.filter((r) => r !== risk)
        : [...formData.risks, risk]
    );
  };

  const toggleGrade = (grade: string) => {
    if (grade === '不限') {
      updateField('targetGrade', formData.targetGrade.includes('不限') ? [] : ['不限']);
      return;
    }
    const withoutUnlimited = formData.targetGrade.filter((item) => item !== '不限');
    updateField(
      'targetGrade',
      withoutUnlimited.includes(grade)
        ? withoutUnlimited.filter((item) => item !== grade)
        : [...withoutUnlimited, grade]
    );
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (skillInput.trim()) {
        addSkillTag(skillInput);
      }
    }
  };

  // Filter skill library based on search
  const filteredSkillLibrary = (() => {
    if (!skillSearch.trim()) return skillLibrary;
    const filtered: Record<string, string[]> = {};
    for (const [cat, tags] of Object.entries(skillLibrary)) {
      const matched = tags.filter((tag) =>
        tag.toLowerCase().includes(skillSearch.toLowerCase())
      );
      if (matched.length > 0) {
        filtered[cat] = matched;
      }
    }
    return filtered;
  })();

  const hasSkillResults = Object.keys(filteredSkillLibrary).length > 0;

  const handlePublish = async () => {
    setMessage('');
    if (!auth?.token) {
      setMessage('请先登录发布端账号');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/opportunities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!data.success) {
        setMessage(data.message || '发布失败');
        return;
      }
      setMessage('发布成功，学生端机会广场已可见');
      setTimeout(() => router.push('/published'), 700);
    } catch {
      setMessage('网络错误，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          发布新的成长机会
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          填写以下信息，帮助学生找到适合他们的成长机会
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all duration-200 ${
                  currentStep > step.number
                    ? 'bg-teal-500 text-white'
                    : currentStep === step.number
                      ? 'bg-navy-500 text-white'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {currentStep > step.number ? (
                  <Check className="h-4 w-4" />
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  currentStep >= step.number
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`mx-3 h-px w-10 ${
                  currentStep > step.number ? 'bg-teal-500' : 'bg-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-6">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-navy-500" />
                <h2 className="text-lg font-semibold text-foreground">
                  基础信息
                </h2>
              </div>

              <div className="grid gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">机会名称 *</Label>
                  <Input
                    id="name"
                    placeholder="例：2025暑期人工智能科研项目"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="h-10"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>机会类型 *</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(val) => updateField('type', val)}
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="选择类型" />
                      </SelectTrigger>
                      <SelectContent>
                        {opportunityTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="organization">发布单位 *</Label>
                    <Input
                      id="organization"
                      placeholder="例：计算机科学与技术学院"
                      value={formData.organization}
                      onChange={(e) =>
                        updateField('organization', e.target.value)
                      }
                      className="h-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">发布者名称</Label>
                    <Input
                      id="contactPerson"
                      placeholder="例：张教授"
                      value={formData.contactPerson}
                      onChange={(e) => updateField('contactPerson', e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact">联系方式</Label>
                    <Input
                      id="contact"
                      placeholder="例：邮箱 / 电话 / 办公室"
                      value={formData.contact}
                      onChange={(e) => updateField('contact', e.target.value)}
                      className="h-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">机会简介 *</Label>
                  <Textarea
                    id="description"
                    placeholder="请详细描述该机会的内容、目标和特色..."
                    value={formData.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label>适合对象</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs text-muted-foreground">
                        年级要求
                      </Label>
                      <div className="grid grid-cols-2 gap-2 rounded-lg border border-border p-3">
                        {gradeOptions.map((grade) => (
                          <label
                            key={grade}
                            className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition-all duration-200 ${
                              formData.targetGrade.includes(grade)
                                ? 'border-teal-300 bg-teal-50 text-teal-700'
                                : 'border-border text-muted-foreground hover:border-teal-200 hover:text-foreground'
                            }`}
                          >
                            <Checkbox
                              checked={formData.targetGrade.includes(grade)}
                              onCheckedChange={() => toggleGrade(grade)}
                              className={formData.targetGrade.includes(grade) ? 'border-teal-500 data-[state=checked]:bg-teal-500' : ''}
                            />
                            {grade}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs text-muted-foreground">
                        专业要求
                      </Label>
                      <Input
                        placeholder="例：计算机相关专业"
                        value={formData.targetMajor}
                        onChange={(e) =>
                          updateField('targetMajor', e.target.value)
                        }
                        className="h-10"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Requirements & Rules */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-navy-500" />
                <h2 className="text-lg font-semibold text-foreground">
                  要求与规则
                </h2>
              </div>

              <div className="grid gap-5">
                {/* Skill tags with library */}
                <div className="space-y-2">
                  <Label>技能要求</Label>
                  <p className="text-xs text-muted-foreground">
                    从标签库中选择或自由输入技能标签
                  </p>

                  {/* Selected tags display */}
                  {formData.skillTags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.skillTags.map((tag) => (
                        <Badge
                          key={tag}
                          className="gap-1 bg-teal-50 text-teal-700 hover:bg-teal-100"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeSkillTag(tag)}
                            className="ml-0.5 rounded-full p-0.5 hover:bg-teal-200"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Input + dropdown */}
                  <div className="relative">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          ref={skillInputRef}
                          placeholder="搜索标签库或输入自定义技能..."
                          value={skillInput}
                          onChange={(e) => {
                            setSkillInput(e.target.value);
                            setSkillSearch(e.target.value);
                            setShowSkillDropdown(true);
                          }}
                          onFocus={() => setShowSkillDropdown(true)}
                          onKeyDown={handleSkillKeyDown}
                          className="h-10 pl-9"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          if (skillInput.trim()) {
                            addSkillTag(skillInput);
                          }
                        }}
                        className="h-10 shrink-0 gap-1.5 px-3"
                      >
                        <Plus className="h-4 w-4" />
                        添加
                      </Button>
                    </div>

                    {/* Dropdown with skill library */}
                    {showSkillDropdown && hasSkillResults && (
                      <div
                        ref={dropdownRef}
                        className="absolute left-0 right-0 top-12 z-20 max-h-64 overflow-y-auto rounded-lg border border-border bg-white shadow-lg"
                      >
                        {Object.entries(filteredSkillLibrary).map(
                          ([category, tags]) => (
                            <div key={category}>
                              <div className="sticky top-0 bg-muted/80 px-3 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur-sm">
                                {category}
                              </div>
                              <div className="flex flex-wrap gap-1.5 px-3 py-2">
                                {tags.map((tag) => {
                                  const isSelected =
                                    formData.skillTags.includes(tag);
                                  return (
                                    <button
                                      key={tag}
                                      type="button"
                                      onClick={() => {
                                        if (isSelected) {
                                          removeSkillTag(tag);
                                        } else {
                                          addSkillTag(tag);
                                        }
                                      }}
                                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150 ${
                                        isSelected
                                          ? 'border-teal-300 bg-teal-50 text-teal-700'
                                          : 'border-border text-muted-foreground hover:border-teal-200 hover:text-foreground'
                                      }`}
                                    >
                                      {isSelected && (
                                        <Check className="mr-0.5 inline h-3 w-3" />
                                      )}
                                      {tag}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Materials */}
                <div className="space-y-2">
                  <Label>材料要求</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {materialOptions.map((material) => (
                      <label
                        key={material}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-all duration-200 ${
                          formData.materials.includes(material)
                            ? 'border-teal-300 bg-teal-50 text-teal-700'
                            : 'border-border hover:border-teal-200'
                        }`}
                      >
                        <Checkbox
                          checked={formData.materials.includes(material)}
                          onCheckedChange={() => toggleMaterial(material)}
                          className={
                            formData.materials.includes(material)
                              ? 'border-teal-500 data-[state=checked]:bg-teal-500'
                              : ''
                          }
                        />
                        {material}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Duration & Deadline */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">项目周期</Label>
                    <Select
                      value={formData.duration}
                      onValueChange={(val) => updateField('duration', val)}
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="选择周期" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1个月以内">1个月以内</SelectItem>
                        <SelectItem value="1-3个月">1-3个月</SelectItem>
                        <SelectItem value="3-6个月">3-6个月</SelectItem>
                        <SelectItem value="6-12个月">6-12个月</SelectItem>
                        <SelectItem value="1年以上">1年以上</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">报名截止时间 *</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => updateField('deadline', e.target.value)}
                      className="h-10"
                    />
                  </div>
                </div>

                {/* Participation & Location */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>参与形式</Label>
                    <RadioGroup
                      value={formData.participationForm}
                      onValueChange={(val) =>
                        updateField('participationForm', val)
                      }
                      className="flex gap-4"
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="个人" id="individual" />
                        <Label htmlFor="individual" className="cursor-pointer">
                          个人
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="团队" id="team" />
                        <Label htmlFor="team" className="cursor-pointer">
                          团队
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="均可" id="both" />
                        <Label htmlFor="both" className="cursor-pointer">
                          均可
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="space-y-2">
                    <Label>活动形式</Label>
                    <RadioGroup
                      value={formData.locationForm}
                      onValueChange={(val) =>
                        updateField('locationForm', val)
                      }
                      className="flex gap-4"
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="线上" id="online" />
                        <Label htmlFor="online" className="cursor-pointer">
                          线上
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="线下" id="offline" />
                        <Label htmlFor="offline" className="cursor-pointer">
                          线下
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="线上线下结合" id="hybrid" />
                        <Label htmlFor="hybrid" className="cursor-pointer">
                          结合
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Growth Value */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-teal-500" />
                <h2 className="text-lg font-semibold text-foreground">
                  成长价值
                </h2>
              </div>

              <div className="grid gap-5">
                {/* Benefits */}
                <div className="space-y-2">
                  <Label>潜在收益</Label>
                  <div className="flex flex-wrap gap-3">
                    {benefitOptions.map((benefit) => (
                      <button
                        key={benefit}
                        type="button"
                        onClick={() => toggleBenefit(benefit)}
                        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          formData.benefits.includes(benefit)
                            ? 'border-teal-300 bg-teal-50 text-teal-700'
                            : 'border-border text-muted-foreground hover:border-teal-200 hover:text-foreground'
                        }`}
                      >
                        {benefit}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Risks */}
                <div className="space-y-2">
                  <Label>风险说明</Label>
                  <div className="flex flex-wrap gap-3">
                    {riskOptions.map((risk) => (
                      <button
                        key={risk}
                        type="button"
                        onClick={() => toggleRisk(risk)}
                        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          formData.risks.includes(risk)
                            ? 'border-amber-300 bg-amber-50 text-amber-700'
                            : 'border-border text-muted-foreground hover:border-amber-200 hover:text-foreground'
                        }`}
                      >
                        {risk}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirm & Preview */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-navy-500" />
                <h2 className="text-lg font-semibold text-foreground">
                  确认发布
                </h2>
              </div>

              <p className="text-sm text-muted-foreground">
                请检查以下信息，确认无误后即可发布
              </p>

              {/* Preview card */}
              <div className="rounded-xl border border-teal-200 bg-gradient-to-br from-white to-teal-50/30 p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      {formData.type && (
                        <Badge
                          className={`text-xs ${typeColors[formData.type] || 'bg-slate-100 text-slate-700'}`}
                        >
                          {formData.type}
                        </Badge>
                      )}
                      {formData.participationForm && (
                        <Badge
                          variant="outline"
                          className="text-xs text-muted-foreground"
                        >
                          {formData.participationForm}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {formData.name || '未填写机会名称'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {formData.organization || '未填写发布单位'}
                    </p>
                    {(formData.contactPerson || formData.contact) && (
                      <p className="text-xs text-muted-foreground">
                        {formData.contactPerson || '未填写发布者'} · {formData.contact || '未填写联系方式'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {formData.description && (
                    <div>
                      <p className="mb-1 text-xs font-medium text-muted-foreground">
                        机会简介
                      </p>
                      <p className="text-sm text-foreground">
                        {formData.description}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    {formData.skillTags.length > 0 && (
                      <div>
                        <p className="mb-2 text-xs font-medium text-muted-foreground">
                          技能要求
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {formData.skillTags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {formData.deadline && (
                      <div>
                        <p className="mb-1 text-xs font-medium text-muted-foreground">
                          截止时间
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {formData.deadline}
                        </p>
                      </div>
                    )}

                    {(formData.targetGrade.length > 0 || formData.targetMajor) && (
                      <div>
                        <p className="mb-1 text-xs font-medium text-muted-foreground">
                          适合对象
                        </p>
                        <p className="text-sm text-foreground">
                          {[formData.targetGrade.join(' / '), formData.targetMajor]
                            .filter(Boolean)
                            .join(' / ')}
                        </p>
                      </div>
                    )}

                    {formData.benefits.length > 0 && (
                      <div>
                        <p className="mb-2 text-xs font-medium text-muted-foreground">
                          潜在收益
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {formData.benefits.map((b) => (
                            <Badge
                              key={b}
                              className="bg-teal-50 text-xs text-teal-700"
                            >
                              {b}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {formData.risks.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-medium text-amber-600">
                        风险提示
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {formData.risks.map((r) => (
                          <Badge
                            key={r}
                            className="bg-amber-50 text-xs text-amber-700"
                          >
                            {r}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
          disabled={currentStep === 1}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          上一步
        </Button>
        <div className="flex gap-3">
          {currentStep === 4 && (
            <Button
              variant="outline"
              className="gap-1.5 border-amber-300 text-amber-700 hover:bg-amber-50"
            >
              <Save className="h-4 w-4" />
              保存草稿
            </Button>
          )}
          {message && (
            <span className="self-center text-sm text-muted-foreground">
              {message}
            </span>
          )}
          {currentStep < 4 ? (
            <Button
              onClick={() =>
                setCurrentStep((prev) => Math.min(4, prev + 1))
              }
              className="gap-1 bg-navy-500 hover:bg-navy-600"
            >
              下一步
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handlePublish}
              disabled={submitting}
              className="gap-1.5 bg-teal-500 hover:bg-teal-600 text-white"
            >
              <Send className="h-4 w-4" />
              {submitting ? '发布中...' : '正式发布'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

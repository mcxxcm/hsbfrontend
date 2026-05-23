'use client';

import { useEffect, useState } from 'react';
import { Building2, Check, Contact, Loader2, Save, UserRound } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/components/auth-provider';

const publisherTypes = [
  { value: 'teacher', label: '老师' },
  { value: 'lab', label: '实验室' },
  { value: 'club', label: '社团' },
  { value: 'enterprise', label: '企业' },
  { value: 'admin', label: '学院/管理员' },
];

export default function SettingsPage() {
  const { auth, user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    publisher_default_name: '',
    contact: '',
    organization: '',
    publisher_default_type: 'teacher',
  });

  useEffect(() => {
    if (!auth?.token) return;
    setLoading(true);
    fetch('/api/user/settings', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        const next = data.success ? data.data : user;
        if (!next) return;
        setForm({
          publisher_default_name: next.publisher_default_name || next.name || '',
          contact: next.contact || '',
          organization: next.organization || '',
          publisher_default_type: next.publisher_default_type || next.role || 'teacher',
        });
      })
      .catch(() => setMessage('设置加载失败'))
      .finally(() => setLoading(false));
  }, [auth?.token, user]);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const saveSettings = async () => {
    if (!auth?.token) {
      setMessage('请先登录');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      const res = await fetch('/api/user/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          name: form.publisher_default_name,
          organization: form.organization,
          contact: form.contact,
          publisher_default_name: form.publisher_default_name,
          publisher_default_type: form.publisher_default_type,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setMessage(data.message || '保存失败');
        return;
      }
      updateUser(data.data);
      setMessage('设置已保存，之后发布机会会自动带入这些默认信息');
    } catch {
      setMessage('网络错误，保存失败');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">个人中心</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          设置发布机会时默认带入的发布者信息。学生只能看到联系方式，不提供站内沟通功能。
        </p>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardContent className="space-y-6 p-6">
          <div className="flex items-center gap-2">
            <UserRound className="h-5 w-5 text-navy-500" />
            <h2 className="text-lg font-semibold text-foreground">发布者默认信息</h2>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> 正在读取设置...
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="publisherName">默认名称</Label>
                <Input
                  id="publisherName"
                  value={form.publisher_default_name}
                  onChange={(event) => updateField('publisher_default_name', event.target.value)}
                  placeholder="例：张教授"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">默认联系方式</Label>
                <Input
                  id="contact"
                  value={form.contact}
                  onChange={(event) => updateField('contact', event.target.value)}
                  placeholder="例：zhang@sysu.edu.cn / 办公室电话"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization">所属单位</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="organization"
                    value={form.organization}
                    onChange={(event) => updateField('organization', event.target.value)}
                    className="pl-9"
                    placeholder="例：中山大学计算机学院"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>发布者默认类型</Label>
                <Select
                  value={form.publisher_default_type}
                  onValueChange={(value) => updateField('publisher_default_type', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="选择发布者类型" />
                  </SelectTrigger>
                  <SelectContent>
                    {publisherTypes.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {message && (
            <div className="flex items-center gap-2 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-700">
              <Check className="h-4 w-4" /> {message}
            </div>
          )}

          <div className="flex justify-end">
            <Button onClick={saveSettings} disabled={saving || loading} className="gap-2">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              保存设置
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm">
        <CardContent className="flex items-start gap-3 p-5 text-sm text-muted-foreground">
          <Contact className="mt-0.5 h-4 w-4 text-muted-foreground" />
          <p>
            这些信息会作为发布表单的默认值，也会在机会详情展示给学生，方便他们了解发布方来源和报名咨询渠道。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

import { Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">报名情况</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          查看所有机会的报名情况与申请人信息
        </p>
      </div>
      <Card className="border-border/50 shadow-sm">
        <CardContent className="flex flex-col items-center justify-center py-20">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
            <Users className="h-8 w-8 text-teal-500" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">报名管理功能</p>
          <p className="mt-1 text-xs text-muted-foreground">该功能正在开发中，敬请期待</p>
        </CardContent>
      </Card>
    </div>
  );
}

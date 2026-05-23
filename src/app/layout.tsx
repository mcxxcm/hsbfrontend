import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';
import { AuthProvider } from '@/components/auth-provider';
import { RouteGuard } from '@/components/route-guard';
import { AppShell } from '@/components/app-shell';

export const metadata: Metadata = {
  title: {
    default: 'CampusNavigator | 大学生成长机会导航平台',
    template: '%s | CampusNavigator',
  },
  description:
    'CampusNavigator 是大学生成长机会导航平台，帮助发布者快速、高效地发布校园机会并管理已发布机会。',
  keywords: [
    'CampusNavigator',
    '大学生',
    '成长机会',
    '校园导航',
    '科研',
    '竞赛',
    '实习',
  ],
  authors: [{ name: 'CampusNavigator Team' }],
  generator: 'CampusNavigator',
  openGraph: {
    title: 'CampusNavigator | 大学生成长机会导航平台',
    description: '帮助发布者快速、高效地发布校园机会并管理已发布机会。',
    type: 'website',
    locale: 'zh_CN',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN">
      <body className={`antialiased`}>
        <AuthProvider>
          {isDev && <Inspector />}
          <RouteGuard>
            <AppShell>{children}</AppShell>
          </RouteGuard>
        </AuthProvider>
      </body>
    </html>
  );
}

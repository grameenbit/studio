'use client';

import StatCard from '@/components/dashboard/StatCard';
import PerformanceChart from '@/components/dashboard/PerformanceChart';
import RecentCampaigns from '@/components/dashboard/RecentCampaigns';
import { Button } from '@/components/ui/button';
import {
  DollarSign,
  Eye,
  MousePointerClick,
  PieChart,
  Plus,
  BarChart,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  // Mock data for display purposes
  const stats = [
    {
      title: 'Total Spent',
      value: '$0.00',
      change: '+12.5%',
      icon: DollarSign,
      iconBgColor: 'bg-green-500/10',
      iconColor: 'text-green-500',
    },
    {
      title: 'Impressions',
      value: '0',
      change: '+8.2%',
      icon: Eye,
      iconBgColor: 'bg-blue-500/10',
      iconColor: 'text-blue-500',
    },
    {
      title: 'Clicks',
      value: '0',
      change: '+15.3%',
      icon: MousePointerClick,
      iconBgColor: 'bg-purple-500/10',
      iconColor: 'text-purple-500',
    },
    {
      title: 'CTR',
      value: '0.00%',
      change: '+2.1%',
      icon: PieChart,
      iconBgColor: 'bg-orange-500/10',
      iconColor: 'text-orange-500',
    },
  ];

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Advertiser Dashboard
          </h1>
          <p className="text-muted-foreground">
            Track your campaigns and performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <BarChart className="mr-2 h-4 w-4" />
            Real-time Analytics
          </Button>
          <Button asChild>
            <Link href="/dashboard/create-ad">
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-4">
        <PerformanceChart />
        <RecentCampaigns />
      </div>
    </main>
  );
}

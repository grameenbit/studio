'use client';

import { BarChart, Plus, DollarSign, Eye, Globe, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { onSnapshot, query, collection, where, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Site } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const statCards = [
  {
    title: 'Total Earnings',
    value: '$0.00',
    change: '+18.5%',
    icon: DollarSign,
    iconBgColor: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    title: 'Total Impressions',
    value: '0',
    change: '+12.3%',
    icon: Eye,
    iconBgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Active Sites',
    value: '0',
    change: '0 total',
    icon: Globe,
    iconBgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    title: 'Avg eCPM',
    value: '$0.00',
    change: '+5.2%',
    icon: TrendingUp,
    iconBgColor: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
];

const chartData = [
  { day: 'Mon', value: 45 },
  { day: 'Tue', value: 52 },
  { day: 'Wed', value: 38 },
  { day: 'Thu', value: 58 },
  { day: 'Fri', value: 61 },
  { day: 'Sat', value: 65 },
  { day: 'Sun', value: 72 },
];


const StatCard = ({ title, value, change, icon: Icon, iconBgColor, iconColor }: (typeof statCards)[0]) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className={`p-2 rounded-md ${iconBgColor}`}>
        <Icon className={`h-5 w-5 ${iconColor}`} />
      </div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{change}</p>
    </CardContent>
  </Card>
);

function RecentSitesSkeleton() {
    return (
      <div className="space-y-4">
        {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-md" />
                    <div>
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-3 w-24 mt-1" />
                    </div>
                </div>
                <div className="text-right flex items-center gap-4">
                    <div>
                        <Skeleton className="h-4 w-12" />
                        <Skeleton className="h-3 w-16 mt-1" />
                    </div>
                   <Skeleton className="h-6 w-20 rounded-full" />
                </div>
            </div>
        ))}
      </div>
    );
}

export default function PublisherPage() {
    const { user } = useAuth();
    const [websites, setWebsites] = useState<Site[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        setLoading(true);
        const sitesCollection = collection(db, 'sites');
        const q = query(sitesCollection, where('ownerId', '==', user.uid), limit(5));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const sitesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Site));
            setWebsites(sitesData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching recent sites:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-background">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Publisher Dashboard</h1>
          <p className="text-muted-foreground">Monetize your traffic</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <BarChart className="mr-2 h-4 w-4" />
            Real-time Analytics
          </Button>
          <Button asChild>
            <Link href="/dashboard/publisher/add-website">
              <Plus className="mr-2 h-4 w-4" />
              Add Website
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Earnings Overview</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorUv)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Your Websites</CardTitle>
            <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/publisher/websites">
                    View All <ArrowUpRight className="ml-2 h-4 w-4"/>
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
            {loading ? <RecentSitesSkeleton /> : (
                <div className="space-y-4">
                    {websites.map(site => (
                        <div key={site.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 rounded-md">
                                    <Globe className="h-5 w-5 text-green-600"/>
                                </div>
                                <div>
                                    <p className="font-medium">{site.url}</p>
                                    <p className="text-sm text-muted-foreground capitalize">{site.category}</p>
                                </div>
                            </div>
                            <div className="text-right flex items-center gap-4">
                                <div>
                                    <p className="font-semibold">${site.earnings.toFixed(2)}</p>
                                    <p className="text-xs text-muted-foreground">Earnings</p>
                                </div>
                            <Badge variant={site.status === 'approved' ? 'default' : site.status === 'pending' ? 'secondary' : 'destructive'} className="capitalize">{site.status}</Badge>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </CardContent>
      </Card>
    </main>
  );
}

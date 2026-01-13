'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  Tooltip,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { BarChart } from 'lucide-react';

const chartData = [
  { day: 'Mon', impressions: 3800, clicks: 150 },
  { day: 'Tue', impressions: 3000, clicks: 120 },
  { day: 'Wed', impressions: 4800, clicks: 200 },
  { day: 'Thu', impressions: 4500, clicks: 180 },
  { day: 'Fri', impressions: 5200, clicks: 220 },
  { day: 'Sat', impressions: 4800, clicks: 210 },
  { day: 'Sun', impressions: 5500, clicks: 250 },
];

const chartConfig = {
  impressions: {
    label: 'Impressions',
    color: 'hsl(var(--chart-1))',
  },
  clicks: {
    label: 'Clicks',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export default function PerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <BarChart className="h-5 w-5 text-muted-foreground" />
          <CardTitle>Performance Overview</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsla(var(--chart-1), 0.8)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsla(var(--chart-1), 0.1)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsla(var(--chart-2), 0.8)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsla(var(--chart-2), 0.1)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={10} />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="impressions"
              type="natural"
              fill="url(#colorImpressions)"
              stroke="hsl(var(--chart-1))"
              stackId="a"
            />
            <Area
              dataKey="clicks"
              type="natural"
              fill="url(#colorClicks)"
              stroke="hsl(var(--chart-2))"
              stackId="b"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, MousePointerClick, Target, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const performanceData = Array.from({ length: 30 }).map((_, i) => ({
  date: `Day ${i + 1}`,
  impressions: Math.floor(Math.random() * 5000) + 1000,
  clicks: Math.floor(Math.random() * 500) + 50,
}));

export default function BusinessDashboard() {
  const kpis = [
    { title: "Total Impressions", value: "124.5K", icon: Activity, trend: "+12%", color: "text-cyan-400" },
    { title: "Total Clicks", value: "8,432", icon: MousePointerClick, trend: "+8%", color: "text-purple-400" },
    { title: "Avg. CTR", value: "6.8%", icon: Target, trend: "+1.2%", color: "text-green-400" },
    { title: "Budget Spent", value: "₹12,450", icon: Wallet, trend: "45% of total", color: "text-amber-400" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">Business Dashboard</h1>
        <p className="text-muted-foreground mt-1">Monitor your ad campaigns and engagement.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
                <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-serif font-bold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{kpi.trend}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Line yAxisId="left" type="monotone" dataKey="impressions" stroke="var(--accent-cyan)" strokeWidth={3} dot={false} name="Impressions" />
                <Line yAxisId="right" type="monotone" dataKey="clicks" stroke="var(--accent-purple)" strokeWidth={3} dot={false} name="Clicks" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle>Best Performing Route</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col justify-center h-[300px] text-center space-y-4">
            <div className="p-4 rounded-full bg-primary/10 w-16 h-16 mx-auto flex items-center justify-center">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-serif text-foreground">Mumbai → Pune</h3>
              <p className="text-sm text-muted-foreground mt-1">Evening Express</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 bg-card-hover rounded-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">CTR</p>
                <p className="text-xl font-bold text-green-400">8.4%</p>
              </div>
              <div className="p-3 bg-card-hover rounded-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Visits</p>
                <p className="text-xl font-bold text-cyan-400">420</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

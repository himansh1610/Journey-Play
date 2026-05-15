import React from 'react';
import { Users, Video, Building2, Activity, Wallet, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const growthData = Array.from({ length: 12 }).map((_, i) => ({
  month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
  operators: Math.floor(Math.random() * 50) + 10 + (i * 5)
}));

const revenueData = [
  { name: 'Ad Revenue', value: 45000 },
  { name: 'SaaS Plans', value: 32000 },
  { name: 'Content RevShare', value: 15000 },
];

export default function AdminDashboard() {
  const kpis = [
    { title: "Total Operators", value: "142", icon: Users, color: "text-cyan-400" },
    { title: "Total Businesses", value: "856", icon: Building2, color: "text-amber-400" },
    { title: "Platform Revenue", value: "₹2.4M", icon: Wallet, color: "text-green-400" },
    { title: "Content Sessions (hrs)", value: "1.2M", icon: Video, color: "text-purple-400" },
    { title: "Active Journeys (mo)", value: "45.2K", icon: Activity, color: "text-pink-400" },
    { title: "System Health", value: "99.9%", icon: Shield, color: "text-blue-400" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">Super Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Platform-wide overview and health metrics.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, i) => (
          <Card key={i} className="bg-card/50 border-border/50 text-center py-4 hover:bg-card-hover/50 transition-colors cursor-default">
            <kpi.icon className={`w-6 h-6 mx-auto mb-2 ${kpi.color}`} />
            <div className="text-2xl font-serif font-bold mb-1">{kpi.value}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{kpi.title}</div>
          </Card>
        ))}
      </div>

      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>India Operations Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] bg-card-hover rounded-xl border border-border/50 flex items-center justify-center relative overflow-hidden">
            {/* Minimal SVG map representation */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent" />
            <p className="text-muted-foreground font-mono">MAP VISUALIZATION</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Operator Growth (YTD)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }} />
                <Line type="monotone" dataKey="operators" stroke="var(--accent-cyan)" strokeWidth={3} dot={{r: 4, fill: 'var(--bg-card)', strokeWidth: 2}} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} layout="vertical" margin={{left: 40}}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.8)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                <Bar dataKey="value" fill="var(--accent-purple)" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

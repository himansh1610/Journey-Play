import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const engagementData = Array.from({ length: 24 }).map((_, i) => ({
  hour: `${i}:00`,
  sessions: Math.floor(Math.random() * 200) + 20,
}));

export default function OperatorAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Deep insights into traveler behavior and platform revenue.</p>
      </div>

      <Tabs defaultValue="engagement" className="w-full">
        <TabsList className="bg-card/50 border border-border/50 mb-6">
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="insights">Traveler Insights</TabsTrigger>
        </TabsList>
        
        <TabsContent value="engagement" className="space-y-6">
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Hourly Sessions</CardTitle>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={engagementData}>
                  <defs>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="hour" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }} />
                  <Area type="monotone" dataKey="sessions" stroke="var(--accent-cyan)" strokeWidth={2} fillOpacity={1} fill="url(#colorSessions)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="content"><div className="p-8 text-center text-muted-foreground">Content analytics coming soon.</div></TabsContent>
        <TabsContent value="revenue"><div className="p-8 text-center text-muted-foreground">Revenue reports coming soon.</div></TabsContent>
        <TabsContent value="insights"><div className="p-8 text-center text-muted-foreground">Traveler insights coming soon.</div></TabsContent>
      </Tabs>
    </div>
  );
}

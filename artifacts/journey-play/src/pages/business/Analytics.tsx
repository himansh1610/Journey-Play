import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Filter } from 'lucide-react';

const funnelData = [
  { stage: 'Impressions', count: 124500, color: 'var(--accent-cyan)' },
  { stage: 'Clicks', count: 8432, color: 'var(--accent-purple)' },
  { stage: 'Code Reveals', count: 2150, color: 'var(--accent-amber)' },
  { stage: 'Store Visits', count: 860, color: 'var(--accent-green)' },
];

export default function BusinessAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Deep dive into your campaign performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="stage" type="category" stroke="rgba(255,255,255,0.8)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={32}>
                  {funnelData.map((entry, index) => (
                    <cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card/50 border-border/50 flex-1">
            <CardHeader>
              <CardTitle>Audience Origin Cities</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                 {[
                   { city: 'Mumbai', pct: 45 },
                   { city: 'Pune', pct: 30 },
                   { city: 'Delhi', pct: 15 },
                   { city: 'Other', pct: 10 },
                 ].map(item => (
                   <div key={item.city}>
                     <div className="flex justify-between text-sm mb-1">
                       <span>{item.city}</span>
                       <span className="text-muted-foreground">{item.pct}%</span>
                     </div>
                     <div className="w-full h-2 bg-card-hover rounded-full overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: `${item.pct}%` }} />
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Route Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-40 bg-card-hover rounded-lg border border-border/50 flex flex-col items-center justify-center text-muted-foreground text-sm">
                 <MapPin className="w-6 h-6 mb-2 opacity-50" />
                 Map Placeholder
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

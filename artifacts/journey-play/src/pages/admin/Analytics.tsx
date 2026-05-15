import React, { useEffect, useState } from 'react';
import { Activity, Server, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type LogEvent = { id: number; time: string; msg: string; type: 'info' | 'success' | 'warn' };

export default function AdminAnalytics() {
  const [logs, setLogs] = useState<LogEvent[]>([]);

  useEffect(() => {
    let id = 0;
    const interval = setInterval(() => {
      const types: ('info' | 'success' | 'warn')[] = ['info', 'success', 'success', 'info', 'warn'];
      const messages = [
        'New session started on Route RT-0042',
        'Ticket JP-8X9Y verified successfully',
        'Ad impression recorded for "Highway Kings"',
        'Operator "Sharma Travels" synced local content',
        'Bandwidth drop detected on vehicle MH-04-1234',
        'Payment successful for Premium Upgrade (₹49)'
      ];
      
      const newLog: LogEvent = {
        id: id++,
        time: new Date().toLocaleTimeString([], { hour12: false }),
        msg: messages[Math.floor(Math.random() * messages.length)],
        type: types[Math.floor(Math.random() * types.length)]
      };
      
      setLogs(prev => [newLog, ...prev].slice(0, 15));
    }, 2500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Live Feed & Analytics</h1>
          <p className="text-muted-foreground mt-1">Real-time platform activity monitor.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          System Operational
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <Card className="col-span-1 lg:col-span-2 bg-black border-border/50 flex flex-col relative overflow-hidden">
          <CardHeader className="border-b border-border/50 bg-card/50 pb-4 shrink-0">
            <CardTitle className="font-mono text-sm flex items-center gap-2 text-primary">
              <Zap className="w-4 h-4" /> LIVE EVENT STREAM
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-y-auto font-mono text-xs p-4 space-y-2">
            {logs.map(log => (
              <div key={log.id} className="flex gap-4 animate-in fade-in slide-in-from-left-4">
                <span className="text-muted-foreground opacity-50 shrink-0">[{log.time}]</span>
                <span className={
                  log.type === 'success' ? 'text-green-400' :
                  log.type === 'warn' ? 'text-amber-400' :
                  'text-cyan-400'
                }>{log.msg}</span>
              </div>
            ))}
            {logs.length === 0 && <div className="text-muted-foreground italic">Waiting for events...</div>}
          </CardContent>
          {/* Scanline effect */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,212,255,0.05)_50%)] bg-[length:100%_4px]" />
        </Card>

        <div className="space-y-6 flex flex-col min-h-0">
          <Card className="bg-card/50 border-border/50 flex-1 flex flex-col">
             <CardHeader className="pb-2 shrink-0">
               <CardTitle className="text-sm text-muted-foreground uppercase">Current Load</CardTitle>
             </CardHeader>
             <CardContent className="flex-1 flex flex-col justify-center">
                <div className="text-5xl font-bold font-mono text-foreground">42.5K</div>
                <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1"><Activity className="w-4 h-4 text-cyan-400" /> Concurrent Sessions</p>
             </CardContent>
          </Card>
          
          <Card className="bg-card/50 border-border/50 flex-1 flex flex-col">
             <CardHeader className="pb-2 shrink-0">
               <CardTitle className="text-sm text-muted-foreground uppercase">Active Servers</CardTitle>
             </CardHeader>
             <CardContent className="flex-1 flex flex-col justify-center">
                <div className="text-5xl font-bold font-mono text-foreground">842</div>
                <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1"><Server className="w-4 h-4 text-purple-400" /> Edge Nodes Online</p>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

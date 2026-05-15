import React from 'react';
import { Plus, Edit, Pause, Play, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const MOCK_ADS = [
  { id: '1', title: 'Summer Menu Special', type: 'Sponsored Card', status: 'Active', impressions: '45.2K', clicks: '2.1K', spent: 4500, budget: 10000 },
  { id: '2', title: 'Weekend Hotel Stay', type: 'Banner', status: 'Active', impressions: '89.1K', clicks: '5.4K', spent: 12000, budget: 15000 },
  { id: '3', title: 'Highway Food Court', type: 'Interstitial', status: 'Paused', impressions: '12.4K', clicks: '840', spent: 2100, budget: 5000 },
];

export default function BusinessAds() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Ad Campaigns</h1>
          <p className="text-muted-foreground mt-1">Manage your advertisements and track performance.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Plus className="w-4 h-4 mr-2" /> Create Ad
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_ADS.map((ad) => (
          <Card key={ad.id} className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
            <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
              <div className="w-32 h-24 bg-card-hover rounded-lg flex items-center justify-center border border-border/50 shrink-0">
                <span className="text-xs text-muted-foreground">Ad Preview</span>
              </div>
              
              <div className="flex-1 space-y-2 w-full">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-foreground">{ad.title}</h3>
                  <Badge variant="outline" className={ad.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}>
                    {ad.status}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">{ad.type}</div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Impressions</p>
                    <p className="font-mono text-sm">{ad.impressions}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Clicks</p>
                    <p className="font-mono text-sm">{ad.clicks}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground uppercase flex justify-between">
                      <span>Budget: ₹{ad.spent} / ₹{ad.budget}</span>
                      <span>{Math.round((ad.spent/ad.budget)*100)}%</span>
                    </p>
                    <Progress value={(ad.spent/ad.budget)*100} className="h-1.5 mt-1 bg-card-hover" />
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col gap-2 shrink-0 w-full md:w-auto">
                <Button variant="outline" size="sm" className="flex-1 border-border/50 hover:bg-card-hover">
                  <Edit className="w-4 h-4 md:mr-0 lg:mr-2" /> <span className="hidden lg:inline">Edit</span>
                </Button>
                {ad.status === 'Active' ? (
                  <Button variant="outline" size="sm" className="flex-1 border-amber-500/30 text-amber-400 hover:bg-amber-500/10">
                    <Pause className="w-4 h-4 md:mr-0 lg:mr-2" /> <span className="hidden lg:inline">Pause</span>
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" className="flex-1 border-green-500/30 text-green-400 hover:bg-green-500/10">
                    <Play className="w-4 h-4 md:mr-0 lg:mr-2" /> <span className="hidden lg:inline">Resume</span>
                  </Button>
                )}
                <Button variant="outline" size="sm" className="flex-1 border-border/50 hover:bg-card-hover">
                  <BarChart2 className="w-4 h-4 md:mr-0 lg:mr-2" /> <span className="hidden lg:inline">Stats</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

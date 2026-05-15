import React from 'react';
import { Video, Music, BookOpen, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

const MOCK_PACKAGES = [
  { id: '1', name: 'Blockbuster Movies (Hindi)', type: 'Movies', items: 120, size: '24 GB', active: true },
  { id: '2', name: 'Regional Hits (Marathi)', type: 'Movies', items: 45, size: '8.5 GB', active: true },
  { id: '3', name: 'Top 50 Pop Hits', type: 'Music', items: 50, size: '1.2 GB', active: true },
  { id: '4', name: 'Kids Entertainment', type: 'Kids', items: 80, size: '12 GB', active: false },
];

export default function AdminContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Content Packages</h1>
          <p className="text-muted-foreground mt-1">Manage OTT content bundles deployed to operator local servers.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Plus className="w-4 h-4 mr-2" /> New Package
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_PACKAGES.map((pkg) => (
          <Card key={pkg.id} className="bg-card/50 border-border/50 hover:border-primary/30 transition-colors flex flex-col">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-card-hover border border-border/50">
                  {pkg.type === 'Movies' ? <Video className="w-6 h-6 text-primary" /> : 
                   pkg.type === 'Music' ? <Music className="w-6 h-6 text-purple-400" /> :
                   <BookOpen className="w-6 h-6 text-amber-400" />}
                </div>
                <Switch checked={pkg.active} />
              </div>
              
              <h3 className="font-bold text-lg text-foreground mb-1">{pkg.name}</h3>
              <Badge variant="secondary" className="bg-card-hover text-muted-foreground mb-6">{pkg.type}</Badge>
              
              <div className="flex justify-between items-end border-t border-border/50 pt-4 mt-auto">
                <div>
                  <div className="text-xs text-muted-foreground uppercase">Items</div>
                  <div className="font-mono text-sm">{pkg.items}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground uppercase">Storage Size</div>
                  <div className="font-mono text-sm">{pkg.size}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

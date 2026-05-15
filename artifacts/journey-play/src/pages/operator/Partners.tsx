import React from 'react';
import { Plus, Store, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const MOCK_PARTNERS = [
  { id: '1', name: 'Highway Kings Dhaba', category: 'Restaurant', activeAds: 3, budgetSpent: 75, status: 'Active' },
  { id: '2', name: 'Oyo Rooms Central', category: 'Hotel', activeAds: 5, budgetSpent: 45, status: 'Active' },
  { id: '3', name: 'Local Crafts', category: 'Shopping', activeAds: 0, budgetSpent: 0, status: 'Pending' },
];

export default function OperatorPartners() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Business Partners</h1>
          <p className="text-muted-foreground mt-1">Manage local businesses advertising on your routes.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Plus className="w-4 h-4 mr-2" /> Invite Business
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PARTNERS.map((partner) => (
          <Card key={partner.id} className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-card-hover border border-border/50 flex items-center justify-center">
                  <Store className="w-6 h-6 text-amber-400" />
                </div>
                <Badge variant="outline" className={
                  partner.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                  'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }>
                  {partner.status}
                </Badge>
              </div>
              
              <h3 className="font-bold text-lg text-foreground mb-1">{partner.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{partner.category}</p>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Active Campaigns</span>
                  <span className="font-bold font-mono">{partner.activeAds}</span>
                </div>
                
                <div>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="text-muted-foreground">Budget Utilization</span>
                    <span className="font-mono">{partner.budgetSpent}%</span>
                  </div>
                  <Progress value={partner.budgetSpent} className="h-1.5 bg-card-hover" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

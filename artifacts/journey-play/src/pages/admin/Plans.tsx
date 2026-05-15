import React from 'react';
import { Settings2, Edit } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const PLANS = [
  { name: 'Starter', price: '₹4,999/mo', maxRoutes: 5, maxJourneys: 100, operators: 84 },
  { name: 'Growth', price: '₹12,999/mo', maxRoutes: 25, maxJourneys: 1000, operators: 45 },
  { name: 'Enterprise', price: 'Custom', maxRoutes: 'Unlimited', maxJourneys: 'Unlimited', operators: 13 },
];

export default function AdminPlans() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Plans & Billing Config</h1>
          <p className="text-muted-foreground mt-1">Configure subscription tiers and limits.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Settings2 className="w-4 h-4 mr-2" /> Global Billing Settings
        </Button>
      </div>

      <Card className="bg-card/50 border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-card-hover/50 border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead>PLAN NAME</TableHead>
                <TableHead>MONTHLY PRICE</TableHead>
                <TableHead>ROUTE LIMIT</TableHead>
                <TableHead>JOURNEY LIMIT</TableHead>
                <TableHead>ACTIVE OPERATORS</TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PLANS.map((plan) => (
                <TableRow key={plan.name} className="border-border/50 hover:bg-card-hover/30">
                  <TableCell className="font-bold text-foreground">{plan.name}</TableCell>
                  <TableCell className="font-mono">{plan.price}</TableCell>
                  <TableCell className="text-muted-foreground">{plan.maxRoutes}</TableCell>
                  <TableCell className="text-muted-foreground">{plan.maxJourneys}</TableCell>
                  <TableCell>
                    <div className="inline-flex items-center justify-center px-2 py-1 rounded bg-card-hover border border-border/50 text-xs font-medium">
                      {plan.operators}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                      <Edit className="w-4 h-4 mr-2" /> Edit Limits
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

import React from 'react';
import { Plus, Download, MoreVertical, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const MOCK_OPERATORS = [
  { id: '1', name: 'Sharma Travels', type: 'Bus', plan: 'Growth', routes: 12, status: 'Active' },
  { id: '2', name: 'Deccan Railways', type: 'Train', plan: 'Enterprise', routes: 45, status: 'Active' },
  { id: '3', name: 'Goa Coastal Tours', type: 'Tourism', plan: 'Starter', routes: 3, status: 'Pending' },
];

export default function AdminOperators() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Operators</h1>
          <p className="text-muted-foreground mt-1">Manage platform clients and fleets.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border/50 text-muted-foreground">
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </Button>
          <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
            <Plus className="w-4 h-4 mr-2" /> Add Operator
          </Button>
        </div>
      </div>

      <Card className="bg-card/50 border-border/50">
        <div className="p-4 border-b border-border/50">
          <Input placeholder="Search operators..." className="max-w-xs bg-background/50" />
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-card-hover/50 border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead>NAME</TableHead>
                <TableHead>TYPE</TableHead>
                <TableHead>PLAN</TableHead>
                <TableHead>ROUTES</TableHead>
                <TableHead>STATUS</TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_OPERATORS.map((op) => (
                <TableRow key={op.id} className="border-border/50 hover:bg-card-hover/30 cursor-pointer">
                  <TableCell className="font-medium text-foreground">{op.name}</TableCell>
                  <TableCell className="text-muted-foreground">{op.type}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={op.plan === 'Enterprise' ? 'border-purple-500/30 text-purple-400 bg-purple-500/10' : 'border-border'}>
                      {op.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-muted-foreground">{op.routes}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={op.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}>
                      {op.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                      <MoreVertical className="w-4 h-4" />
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

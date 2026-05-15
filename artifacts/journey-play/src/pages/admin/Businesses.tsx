import React from 'react';
import { Building2, CheckCircle2, XCircle, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const MOCK_BUSINESSES = [
  { id: '1', name: 'Highway Kings Dhaba', category: 'Restaurant', city: 'Jaipur', ads: 3, status: 'Verified' },
  { id: '2', name: 'Oyo Rooms Central', category: 'Hotel', city: 'Delhi', ads: 5, status: 'Verified' },
  { id: '3', name: 'Local Crafts Souvenirs', category: 'Shopping', city: 'Agra', ads: 0, status: 'Pending Verification' },
];

export default function AdminBusinesses() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Local Businesses</h1>
          <p className="text-muted-foreground mt-1">Review and verify business ad partners.</p>
        </div>
      </div>

      <Card className="bg-card/50 border-border/50">
        <div className="p-4 border-b border-border/50">
          <Input placeholder="Search business names or cities..." className="max-w-xs bg-background/50" />
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-card-hover/50 border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead>BUSINESS NAME</TableHead>
                <TableHead>CATEGORY</TableHead>
                <TableHead>CITY</TableHead>
                <TableHead>ACTIVE ADS</TableHead>
                <TableHead>STATUS</TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_BUSINESSES.map((b) => (
                <TableRow key={b.id} className="border-border/50 hover:bg-card-hover/30 transition-colors">
                  <TableCell className="font-medium text-foreground">{b.name}</TableCell>
                  <TableCell className="text-muted-foreground">{b.category}</TableCell>
                  <TableCell>{b.city}</TableCell>
                  <TableCell className="font-mono text-muted-foreground">{b.ads}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={b.status === 'Verified' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}>
                      {b.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {b.status === 'Pending Verification' ? (
                        <>
                          <Button variant="ghost" size="icon" className="text-green-400 hover:text-green-400 hover:bg-green-500/10"><CheckCircle2 className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10"><XCircle className="w-4 h-4" /></Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                          <Eye className="w-4 h-4 mr-2" /> View
                        </Button>
                      )}
                    </div>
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

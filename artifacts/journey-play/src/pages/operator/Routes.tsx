import React from 'react';
import { Plus, MoreVertical, Route as RouteIcon, Play, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const MOCK_ROUTES = [
  { id: '1', name: 'Bhopal ⇄ Mumbai Express', origin: 'Bhopal', destination: 'Mumbai', duration: '14h 30m', distance: '780 km', status: 'Active' },
  { id: '2', name: 'Delhi ⇄ Jaipur AC', origin: 'Delhi', destination: 'Jaipur', duration: '5h 15m', distance: '280 km', status: 'Active' },
  { id: '3', name: 'Pune ⇄ Goa Sleeper', origin: 'Pune', destination: 'Goa', duration: '9h 45m', distance: '450 km', status: 'Inactive' },
];

export default function OperatorRoutes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Routes</h1>
          <p className="text-muted-foreground mt-1">Manage your service routes and connections.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Plus className="w-4 h-4 mr-2" /> Add Route
        </Button>
      </div>

      <Card className="bg-card/50 border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-card-hover/50 border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-mono text-xs">ROUTE ID</TableHead>
                <TableHead>NAME</TableHead>
                <TableHead>ORIGIN → DESTINATION</TableHead>
                <TableHead>DISTANCE</TableHead>
                <TableHead>STATUS</TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ROUTES.map((route) => (
                <TableRow key={route.id} className="border-border/50 hover:bg-card-hover/30 transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground">RT-{route.id.padStart(4, '0')}</TableCell>
                  <TableCell className="font-medium">{route.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{route.origin}</span>
                      <RouteIcon className="w-3 h-3 text-muted-foreground" />
                      <span className="text-primary">{route.destination}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{route.distance} ({route.duration})</TableCell>
                  <TableCell>
                    <Badge variant={route.status === 'Active' ? 'default' : 'secondary'} className={route.status === 'Active' ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border-green-500/30' : 'bg-muted text-muted-foreground'}>
                      {route.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-border">
                        <DropdownMenuItem className="cursor-pointer hover:bg-card-hover"><Play className="w-4 h-4 mr-2" /> Start Journey</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer hover:bg-card-hover"><Edit className="w-4 h-4 mr-2" /> Edit Details</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer hover:bg-destructive/20 text-destructive focus:bg-destructive/20 focus:text-destructive"><Trash2 className="w-4 h-4 mr-2" /> Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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

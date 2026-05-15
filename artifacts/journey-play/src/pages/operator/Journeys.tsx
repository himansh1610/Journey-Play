import React from 'react';
import { Plus, MapPin, Calendar, Clock, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const MOCK_JOURNEYS = [
  { id: '1', route: 'Bhopal → Mumbai', date: 'Today, 21:30', vehicle: 'MH 04 AB 1234', booked: 42, capacity: 45, status: 'Active' },
  { id: '2', route: 'Delhi → Jaipur', date: 'Tomorrow, 06:00', vehicle: 'DL 01 XY 9876', booked: 12, capacity: 45, status: 'Scheduled' },
  { id: '3', route: 'Pune → Goa', date: 'Yesterday', vehicle: 'MH 12 CD 4567', booked: 45, capacity: 45, status: 'Completed' },
  { id: '4', route: 'Indore → Bhopal', date: 'Today, 14:00', vehicle: 'MP 09 EF 3456', booked: 38, capacity: 40, status: 'Active' },
];

export default function OperatorJourneys() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Journeys</h1>
          <p className="text-muted-foreground mt-1">Track live trips and schedule future ones.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Plus className="w-4 h-4 mr-2" /> Create Journey
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MOCK_JOURNEYS.map((journey) => (
          <Card key={journey.id} className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors flex flex-col group">
            <CardContent className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <Badge variant="outline" className={
                  journey.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                  journey.status === 'Scheduled' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                  'bg-muted/50 text-muted-foreground'
                }>
                  {journey.status}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">JN-{journey.id.padStart(4, '0')}</span>
              </div>
              
              <h3 className="font-bold text-lg mb-4 text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                {journey.route}
              </h3>
              
              <div className="space-y-3 mb-6 flex-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {journey.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Vehicle: {journey.vehicle}
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /> Seats</span>
                  <span className="font-medium text-foreground">{journey.booked} / {journey.capacity}</span>
                </div>
                <Progress value={(journey.booked / journey.capacity) * 100} className="h-2 bg-card-hover" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

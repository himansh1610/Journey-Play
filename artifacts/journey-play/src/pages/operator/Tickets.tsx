import React, { useState } from 'react';
import { Plus, Search, QrCode, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const MOCK_TICKTS = [
  { id: '1', passenger: 'Rahul Sharma', phone: '+91 9876543210', journey: 'Bhopal → Mumbai', seat: '12A', status: 'Active', token: 'JP-8X9Y-2Z1A' },
  { id: '2', passenger: 'Priya Patel', phone: '+91 8765432109', journey: 'Bhopal → Mumbai', seat: '14B', status: 'Used', token: 'JP-3M4N-5P6Q' },
  { id: '3', passenger: 'Amit Kumar', phone: '+91 7654321098', journey: 'Delhi → Jaipur', seat: '4C', status: 'Active', token: 'JP-1A2B-3C4D' },
];

export default function OperatorTickets() {
  const [qrOpen, setQrOpen] = useState(false);
  const [selectedToken, setSelectedToken] = useState('');

  const showQR = (token: string) => {
    setSelectedToken(token);
    setQrOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Tickets & Access</h1>
          <p className="text-muted-foreground mt-1">Issue QR tickets to grant travelers platform access.</p>
        </div>
        <Button onClick={() => showQR('JP-NEW-TICKET-XXX')} className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Plus className="w-4 h-4 mr-2" /> Issue Ticket
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Issued', value: '4,285' },
          { label: 'Active Now', value: '342' },
          { label: 'Used Today', value: '856' },
          { label: 'Expired', value: '1,204' },
        ].map((stat, i) => (
          <Card key={i} className="bg-card/50 border-border/50">
            <CardContent className="p-4 flex flex-col justify-center items-center text-center">
              <span className="text-2xl font-bold font-serif text-foreground">{stat.value}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card/50 border-border/50">
        <div className="p-4 border-b border-border/50 flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search passenger, phone, or token..." className="pl-9 bg-background/50" />
          </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-card-hover/50 border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead>PASSENGER</TableHead>
                <TableHead>JOURNEY & SEAT</TableHead>
                <TableHead>ACCESS TOKEN</TableHead>
                <TableHead>STATUS</TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_TICKTS.map((ticket) => (
                <TableRow key={ticket.id} className="border-border/50 hover:bg-card-hover/30 transition-colors">
                  <TableCell>
                    <div className="font-medium">{ticket.passenger}</div>
                    <div className="text-xs text-muted-foreground">{ticket.phone}</div>
                  </TableCell>
                  <TableCell>
                    <div>{ticket.journey}</div>
                    <div className="text-xs text-muted-foreground">Seat: {ticket.seat}</div>
                  </TableCell>
                  <TableCell>
                    <code className="bg-background px-2 py-1 rounded text-xs text-primary border border-primary/20">{ticket.token}</code>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      ticket.status === 'Active' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' : 
                      'bg-muted/50 text-muted-foreground'
                    }>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => showQR(ticket.token)} className="text-primary hover:text-primary hover:bg-primary/10">
                      <QrCode className="w-4 h-4 mr-2" /> View QR
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="bg-card border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center font-serif text-2xl mb-4">Boarding Pass</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="p-4 rounded-xl bg-white shadow-[0_0_40px_rgba(0,212,255,0.4)] relative">
              {/* Fake QR visual placeholder */}
              <div className="w-48 h-48 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTEwIDEwaDMwdjMwaC0zMHptMTAgMTBoMTB2MTBoLTEwem0tMTAgNDBoMzB2MzBoLTMwem0xMCAxMGgxMHYxMGgtMTB6bTQwLTUwaDMydjMwaC0zMnpNMTAgODBIMHYtMTBoMTB2MTB6IiBmaWxsPSJibGFjayIvPjwvc3ZnPg==')] bg-cover opacity-80" />
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Scan to access JourneyPlay network</p>
              <div className="font-mono text-xl tracking-widest text-primary border border-primary/30 bg-primary/5 px-4 py-2 rounded-lg">
                {selectedToken}
              </div>
            </div>

            <div className="flex gap-4 w-full pt-4 border-t border-border/50">
              <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                <Share2 className="w-4 h-4 mr-2" /> WhatsApp
              </Button>
              <Button variant="outline" className="flex-1 border-primary/30 text-primary hover:bg-primary/10">
                <Download className="w-4 h-4 mr-2" /> Download
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

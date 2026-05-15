import React from 'react';
import { Store, MapPin, CheckCircle, Ticket } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';

export default function BusinessProfile() {
  const form = useForm({
    defaultValues: {
      name: 'Highway Food Court',
      category: 'Restaurant',
      phone: '+91 9876543210',
      address: 'Mumbai-Pune Expressway, Lonavala',
      city: 'Lonavala',
    }
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Business Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your business details and verification.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm font-medium">
          <CheckCircle className="w-4 h-4" /> Verified Business
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Business Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Business Name</FormLabel><FormControl><Input {...field} className="bg-background/50" /></FormControl></FormItem>
                  )} />
                  <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem><FormLabel>Category</FormLabel><FormControl><Input {...field} className="bg-background/50" /></FormControl></FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Contact Phone</FormLabel><FormControl><Input {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem><FormLabel>Full Address</FormLabel><FormControl><Input {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="city" render={({ field }) => (
                  <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
                <Button type="button" className="bg-primary text-primary-foreground">Save Changes</Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-card-hover rounded-lg flex items-center justify-center border border-border/50">
                <span className="text-muted-foreground text-sm">Map Placeholder</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Ticket className="w-5 h-5 text-primary" /> Active Offers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-card-hover rounded-md border border-border/50 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-sm">15% OFF Meals</div>
                    <div className="text-xs text-muted-foreground">Code: JP15</div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-primary">Edit</Button>
                </div>
                <Button variant="outline" className="w-full border-dashed border-border text-muted-foreground hover:text-foreground">
                  + Add New Offer
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

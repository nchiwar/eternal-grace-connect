import { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Events = () => {
  const { toast } = useToast();
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    numberOfAttendees: 1,
    specialRequests: '',
  });

  // Mock data - will connect to Django API
  const events = [
    {
      id: '1',
      title: 'Sunday Worship Service',
      date: '2024-02-18',
      time: '9:00 AM',
      location: 'Main Sanctuary, 123 Faith Avenue, Jos',
      description: 'Join us for a powerful time of worship, prayer, and biblical teaching. Experience the presence of God in a vibrant atmosphere of praise.',
      category: 'service',
      requiresRegistration: false,
      availableSpots: undefined,
    },
    {
      id: '2',
      title: 'Youth Connect 2024',
      date: '2024-02-24',
      time: '4:00 PM',
      location: 'Youth Hall',
      description: 'An exciting gathering for young believers featuring worship, games, testimonies, and powerful teaching relevant to youth today.',
      category: 'youth',
      requiresRegistration: true,
      availableSpots: 150,
    },
    {
      id: '3',
      title: 'Prayer & Fasting Week',
      date: '2024-03-01',
      time: '6:00 PM Daily',
      location: 'Prayer Chapel',
      description: 'A week of consecration, seeking God\'s face for breakthrough, healing, and transformation in our lives and community.',
      category: 'prayer',
      requiresRegistration: false,
      availableSpots: undefined,
    },
    {
      id: '4',
      title: 'Community Outreach',
      date: '2024-03-09',
      time: '10:00 AM',
      location: 'Jos Community Center',
      description: 'Join us as we share God\'s love through practical service - food distribution, medical checkups, and sharing the gospel.',
      category: 'outreach',
      requiresRegistration: true,
      availableSpots: 75,
    },
    {
      id: '5',
      title: 'Marriage Enrichment Seminar',
      date: '2024-03-16',
      time: '2:00 PM',
      location: 'Conference Hall',
      description: 'A transformative seminar for married couples focused on strengthening relationships through biblical principles.',
      category: 'special',
      requiresRegistration: true,
      availableSpots: 100,
    },
    {
      id: '6',
      title: 'Easter Celebration Service',
      date: '2024-03-31',
      time: '9:00 AM',
      location: 'Main Sanctuary',
      description: 'Celebrate the resurrection of our Lord Jesus Christ with special music, drama, and a powerful Easter message.',
      category: 'special',
      requiresRegistration: false,
      availableSpots: undefined,
    },
  ];

  const categoryColors = {
    service: 'bg-primary',
    prayer: 'bg-hope',
    youth: 'bg-secondary',
    outreach: 'bg-accent',
    special: 'bg-destructive',
  };

  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This will connect to Django API
    toast({
      title: 'Registration Successful!',
      description: 'You have successfully registered for the event. A confirmation email will be sent shortly.',
    });
    
    setSelectedEvent(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      numberOfAttendees: 1,
      specialRequests: '',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-divine">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Upcoming Events
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Connect, grow, and serve with us through our various gatherings and activities
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="shadow-card hover:shadow-divine transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={categoryColors[event.category as keyof typeof categoryColors]}>
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </Badge>
                    {event.availableSpots && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{event.availableSpots} spots</span>
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-2xl">{event.title}</CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{event.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { 
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  {event.requiresRegistration ? (
                    <Dialog open={selectedEvent === event.id} onOpenChange={(open) => !open && setSelectedEvent(null)}>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full gap-2" 
                          onClick={() => setSelectedEvent(event.id)}
                        >
                          Register Now
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Register for {event.title}</DialogTitle>
                          <DialogDescription>
                            Fill in your details to reserve your spot for this event.
                          </DialogDescription>
                        </DialogHeader>
                        
                        <form onSubmit={handleRSVP} className="space-y-4">
                          <div>
                            <Label htmlFor="name">Full Name *</Label>
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="email">Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="attendees">Number of Attendees *</Label>
                            <Input
                              id="attendees"
                              type="number"
                              min="1"
                              value={formData.numberOfAttendees}
                              onChange={(e) => setFormData({ ...formData, numberOfAttendees: parseInt(e.target.value) })}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="requests">Special Requests (Optional)</Label>
                            <Textarea
                              id="requests"
                              value={formData.specialRequests}
                              onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                              placeholder="Any special needs or requests..."
                              rows={3}
                            />
                          </div>
                          
                          <Button type="submit" className="w-full">
                            Complete Registration
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;

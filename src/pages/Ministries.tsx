import { Users, Heart, Music, BookOpen, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Ministries = () => {
  // Mock data - will connect to Django API
  const ministries = [
    {
      id: '1',
      name: 'Youth Ministry',
      description: 'Empowering the next generation through dynamic worship, relevant teaching, and vibrant community. Ages 13-25.',
      leader: 'Pastor Emmanuel Okafor',
      meetingTime: 'Saturdays, 4:00 PM',
      contactEmail: 'youth@eternalgrace.org',
      icon: Users,
      color: 'bg-primary',
    },
    {
      id: '2',
      name: 'Children\'s Ministry',
      description: 'Nurturing children in God\'s love through engaging Bible stories, worship, and age-appropriate activities. Ages 3-12.',
      leader: 'Sister Grace Danjuma',
      meetingTime: 'Sundays, 9:00 AM (during main service)',
      contactEmail: 'children@eternalgrace.org',
      icon: Heart,
      color: 'bg-hope',
    },
    {
      id: '3',
      name: 'Worship Ministry',
      description: 'Leading the congregation into God\'s presence through anointed music and heartfelt worship. Choir, instrumentalists, and vocalists.',
      leader: 'Worship Leader David Adeleke',
      meetingTime: 'Tuesdays, 5:00 PM (Practice)',
      contactEmail: 'worship@eternalgrace.org',
      icon: Music,
      color: 'bg-secondary',
    },
    {
      id: '4',
      name: 'Women\'s Fellowship',
      description: 'Building godly women through prayer, Bible study, and mutual support. A safe space for spiritual growth and sisterhood.',
      leader: 'Pastor (Mrs.) Adaeze Adeyemi',
      meetingTime: 'First Saturday Monthly, 10:00 AM',
      contactEmail: 'women@eternalgrace.org',
      icon: Heart,
      color: 'bg-primary',
    },
    {
      id: '5',
      name: 'Men\'s Fellowship',
      description: 'Raising kingdom men who are spiritual leaders in their homes and communities. Focus on discipleship and accountability.',
      leader: 'Deacon Michael Okonkwo',
      meetingTime: 'Last Saturday Monthly, 7:00 AM',
      contactEmail: 'men@eternalgrace.org',
      icon: Users,
      color: 'bg-divine',
    },
    {
      id: '6',
      name: 'Outreach & Missions',
      description: 'Taking the gospel beyond our walls through evangelism, community service, and support for missionaries worldwide.',
      leader: 'Pastor James Bello',
      meetingTime: 'Second Saturday Monthly, 9:00 AM',
      contactEmail: 'missions@eternalgrace.org',
      icon: Heart,
      color: 'bg-hope',
    },
    {
      id: '7',
      name: 'Prayer Ministry',
      description: 'Interceding for the church, community, and nation. Join us in seeking God\'s face for breakthrough and transformation.',
      leader: 'Deaconess Sarah Ibrahim',
      meetingTime: 'Fridays, 6:00 PM',
      contactEmail: 'prayer@eternalgrace.org',
      icon: BookOpen,
      color: 'bg-secondary',
    },
    {
      id: '8',
      name: 'Media & Tech Ministry',
      description: 'Leveraging technology to spread the gospel through live streaming, social media, and multimedia production.',
      leader: 'Brother Daniel Yakubu',
      meetingTime: 'As scheduled',
      contactEmail: 'media@eternalgrace.org',
      icon: Users,
      color: 'bg-primary',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-divine">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Our Ministries
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Discover your place of service and grow in your spiritual gifts through our various ministry departments
          </p>
        </div>
      </section>

      {/* Ministries Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ministries.map((ministry) => {
              const Icon = ministry.icon;
              return (
                <Card key={ministry.id} className="shadow-card hover:shadow-divine transition-smooth">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl ${ministry.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-2xl">{ministry.name}</CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{ministry.description}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-semibold text-foreground">Leader: </span>
                        <span className="text-muted-foreground">{ministry.leader}</span>
                      </div>
                      
                      <div>
                        <span className="font-semibold text-foreground">Meeting Time: </span>
                        <span className="text-muted-foreground">{ministry.meetingTime}</span>
                      </div>
                    </div>
                    
                    <div className="pt-2 space-y-2">
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <Mail className="w-4 h-4" />
                        {ministry.contactEmail}
                      </Button>
                      <Button size="sm" className="w-full">
                        Join Ministry
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Want to Serve?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every member is a minister. Discover your spiritual gifts and find your place in serving God's kingdom.
          </p>
          <Button size="lg" className="gap-2">
            <Phone className="w-5 h-5" />
            Contact Us About Serving
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ministries;

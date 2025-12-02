import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Play, Heart, Users, BookOpen, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LiveStream from '@/components/LiveStream';
import heroImage from '@/assets/hero-worship.jpg';
import communityImage from '@/assets/community.jpg';

const Index = () => {
  const upcomingEvents = [
    {
      title: 'Sunday Worship Service',
      date: 'Every Sunday',
      time: '9:00 AM',
      description: 'Join us for spirit-filled worship and powerful preaching',
    },
    {
      title: 'Youth Connect',
      date: 'This Saturday',
      time: '4:00 PM',
      description: 'Dynamic gathering for young believers',
    },
    {
      title: 'Prayer & Fasting',
      date: 'Next Wednesday',
      time: '6:00 PM',
      description: 'Interceding for our community and nation',
    },
  ];

  const testimonials = [
    {
      name: 'Adaeze Okonkwo',
      text: 'This church has transformed my spiritual journey. The warmth and genuine love here is incredible.',
      role: 'Member since 2020',
    },
    {
      name: 'Pastor Emmanuel',
      text: 'Eternal Grace Fellowship is where faith truly comes alive. Every service is a divine encounter.',
      role: 'Youth Pastor',
    },
    {
      name: 'Grace Danjuma',
      text: 'I found my spiritual family here. The teachings are profound and the community is amazing.',
      role: 'Member since 2019',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Church worship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="animate-in fade-in slide-in-from-bottom duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 backdrop-blur-sm border border-gold/30 mb-6">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm text-primary-foreground">Live Service Every Sunday 9AM</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
              Welcome to<br />
              <span className="text-gold">Eternal Grace Fellowship</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Experience transformative worship, biblical teaching, and a loving community in the heart of Jos, Nigeria
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events">
                <Button size="lg" className="gap-2 bg-gold text-worship hover:bg-gold-light shadow-gold">
                  Join Us This Sunday
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/sermons">
                <Button size="lg" className="gap-2 bg-gold text-worship hover:bg-gold-light shadow-gold">
                  <Play className="w-5 h-5" />
                  Watch Latest Sermon
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '2,500+', label: 'Members' },
              { icon: Calendar, value: '15+', label: 'Ministries' },
              { icon: BookOpen, value: '1,200+', label: 'Sermons' },
              { icon: Heart, value: '10+', label: 'Years Serving' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-in fade-in slide-in-from-bottom" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary mb-4">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Stream Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Watch Live</h2>
              <p className="text-xl text-muted-foreground">
                Join our service from anywhere in the world
              </p>
            </div>
            <LiveStream />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-in fade-in slide-in-from-left">
              <img
                src={communityImage}
                alt="Church community"
                className="rounded-2xl shadow-card"
              />
            </div>
            
            <div className="animate-in fade-in slide-in-from-right">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                A Community Built on <span className="text-primary">Faith & Love</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Eternal Grace Fellowship is a vibrant, non-denominational church in Jos, Nigeria. 
                We are passionate about helping people discover God's purpose for their lives through 
                authentic worship, biblical teaching, and genuine community.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Whether you're seeking spiritual growth, looking for a church family, or simply 
                curious about faith, you'll find a warm welcome here.
              </p>
              <Link to="/about">
                <Button size="lg" className="gap-2">
                  Learn More About Us
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Upcoming <span className="text-primary">Events</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join us for powerful gatherings that will strengthen your faith and connect you with our community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="shadow-card hover:shadow-royal transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg gradient-royal flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{event.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <span>{event.date}</span>
                        <span>•</span>
                        <span>{event.time}</span>
                      </div>
                      <p className="text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/events">
              <Button variant="outline" size="lg" className="gap-2">
                View All Events
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Lives <span className="text-primary">Transformed</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear what our members have to say about their journey with Eternal Grace Fellowship
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Heart key={i} className="w-5 h-5 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-4">"{testimonial.text}"</p>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Ready to Join Our Family?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Experience the love, worship, and fellowship that awaits you at Eternal Grace Fellowship
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/events">
              <Button size="lg" className="gap-2 bg-gold text-worship hover:bg-gold-light">
                Plan Your Visit
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/member-portal">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Become a Member
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

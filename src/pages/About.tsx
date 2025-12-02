import { Heart, Target, Eye, Users, BookOpen, Church } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import communityImage from '@/assets/community.jpg';

const About = () => {
  const coreValues = [
    {
      icon: Heart,
      title: 'Love',
      description: 'We demonstrate God\'s unconditional love to all people',
    },
    {
      icon: BookOpen,
      title: 'Biblical Truth',
      description: 'We stand firmly on the authority of God\'s Word',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in authentic relationships and fellowship',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We pursue excellence in all we do for God\'s glory',
    },
    {
      icon: Church,
      title: 'Worship',
      description: 'We prioritize Spirit-filled worship and prayer',
    },
    {
      icon: Heart,
      title: 'Service',
      description: 'We serve our community with compassion and generosity',
    },
  ];

  const leadership = [
    {
      name: 'Pastor David Adeyemi',
      role: 'Senior Pastor',
      bio: 'With over 15 years of ministry experience, Pastor David leads Eternal Grace Fellowship with a passion for teaching God\'s Word and shepherding His people.',
    },
    {
      name: 'Pastor (Mrs.) Adaeze Adeyemi',
      role: 'Co-Pastor',
      bio: 'A gifted teacher and counselor, Pastor Adaeze ministers particularly to women and families, bringing wisdom and compassion to pastoral care.',
    },
    {
      name: 'Pastor Emmanuel Okafor',
      role: 'Youth Pastor',
      bio: 'Dynamic and relatable, Pastor Emmanuel connects with young people and leads them into passionate relationship with Christ.',
    },
    {
      name: 'Pastor Grace Emmanuel',
      role: 'Associate Pastor',
      bio: 'Anointed in worship and prayer ministry, Pastor Grace facilitates powerful encounters with God\'s presence in our services.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-divine">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            About Us
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Discover our story, vision, and the values that guide Eternal Grace Fellowship
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Our <span className="text-primary">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Eternal Grace Fellowship began in 2014 with a small group of believers gathered in 
                  a living room in Jos, Plateau State. United by a common vision to create a church 
                  where people could experience genuine worship, biblical teaching, and authentic community, 
                  our founding members prayed for God's direction.
                </p>
                <p>
                  What started as 15 people has grown into a vibrant congregation of over 2,500 members. 
                  Yet our heart remains the same: to be a place where everyone—from the skeptic to the 
                  seasoned believer—can encounter God's transforming grace.
                </p>
                <p>
                  Today, we continue to reach our community and beyond through dynamic worship services, 
                  impactful outreach programs, and various ministries that touch lives at every stage of 
                  the spiritual journey.
                </p>
              </div>
            </div>
            
            <div>
              <img
                src={communityImage}
                alt="Church community"
                className="rounded-2xl shadow-card w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-card">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl gradient-divine flex items-center justify-center mb-4">
                  <Eye className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be a Christ-centered church that transforms lives, strengthens families, and 
                  impacts communities across Jos, Nigeria, and beyond—raising a generation of believers 
                  who walk in faith, demonstrate love, and advance God's kingdom.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl gradient-hope flex items-center justify-center mb-4">
                  <Target className="w-7 h-7 text-worship" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To reach the lost with the gospel of Jesus Christ, teach believers to mature in their 
                  faith through biblical instruction, equip disciples for effective ministry, and send 
                  them out to serve and impact their world for God's glory.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Core Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These fundamental principles guide everything we do as a church family
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-divine transition-smooth">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg gradient-divine flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Leadership</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the shepherds God has placed to guide and care for His flock
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 rounded-full gradient-divine mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl text-primary-foreground font-bold">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{leader.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{leader.role}</p>
                  <p className="text-sm text-muted-foreground">{leader.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-8 text-center">
              What We <span className="text-primary">Believe</span>
            </h2>
            
            <div className="space-y-6">
              {[
                {
                  title: 'The Bible',
                  text: 'We believe the Bible is the inspired, infallible Word of God and our final authority for faith and life.',
                },
                {
                  title: 'The Trinity',
                  text: 'We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit.',
                },
                {
                  title: 'Salvation',
                  text: 'We believe salvation is found in Jesus Christ alone through faith, not by works, and is available to all who believe.',
                },
                {
                  title: 'The Church',
                  text: 'We believe the church is the body of Christ, called to worship, fellowship, discipleship, ministry, and mission.',
                },
                {
                  title: 'Eternity',
                  text: 'We believe in the physical return of Jesus Christ and eternal life for all who place their faith in Him.',
                },
              ].map((belief, index) => (
                <Card key={index} className="shadow-card">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">{belief.title}</h3>
                    <p className="text-muted-foreground">{belief.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

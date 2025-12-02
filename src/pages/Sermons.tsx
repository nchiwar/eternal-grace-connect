import { useState } from 'react';
import { Search, Play, Download, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import sermonImage from '@/assets/sermon.jpg';

const Sermons = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data - will connect to Django API
  const sermons = [
    {
      id: '1',
      title: 'Walking in Divine Purpose',
      preacher: 'Pastor David Adeyemi',
      date: '2024-01-07',
      duration: '45 min',
      description: 'Discovering God\'s unique calling for your life and walking in it with confidence.',
      tags: ['Purpose', 'Faith', 'Calling'],
      series: 'New Year Revival',
      thumbnail: sermonImage,
    },
    {
      id: '2',
      title: 'The Power of Prayer',
      preacher: 'Pastor Grace Emmanuel',
      date: '2024-01-14',
      duration: '38 min',
      description: 'Understanding how to pray effectively and see breakthrough in every area of life.',
      tags: ['Prayer', 'Breakthrough', 'Spiritual Warfare'],
      series: 'Prayer Series',
      thumbnail: sermonImage,
    },
    {
      id: '3',
      title: 'Building Strong Families',
      preacher: 'Pastor David Adeyemi',
      date: '2024-01-21',
      duration: '42 min',
      description: 'Biblical principles for creating a Christ-centered home that stands the test of time.',
      tags: ['Family', 'Marriage', 'Parenting'],
      series: 'Family Foundations',
      thumbnail: sermonImage,
    },
    {
      id: '4',
      title: 'Financial Stewardship',
      preacher: 'Pastor Michael Okafor',
      date: '2024-01-28',
      duration: '50 min',
      description: 'God\'s principles for managing finances, giving, and prospering in all you do.',
      tags: ['Finance', 'Stewardship', 'Prosperity'],
      series: 'Kingdom Economics',
      thumbnail: sermonImage,
    },
    {
      id: '5',
      title: 'The Holy Spirit\'s Power',
      preacher: 'Pastor Grace Emmanuel',
      date: '2024-02-04',
      duration: '47 min',
      description: 'Experiencing the fullness of the Holy Spirit and walking in supernatural power.',
      tags: ['Holy Spirit', 'Power', 'Gifts'],
      series: 'Spirit Life',
      thumbnail: sermonImage,
    },
    {
      id: '6',
      title: 'Overcoming Fear with Faith',
      preacher: 'Pastor David Adeyemi',
      date: '2024-02-11',
      duration: '40 min',
      description: 'Breaking free from fear and anxiety through biblical faith and trust in God.',
      tags: ['Fear', 'Faith', 'Victory'],
      series: 'Faith Series',
      thumbnail: sermonImage,
    },
  ];

  const filteredSermons = sermons.filter(sermon =>
    sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sermon.preacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sermon.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-divine">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Sermon Library
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Grow in faith through powerful biblical teachings and life-changing messages
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search sermons by title, speaker, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-background border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sermons Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing {filteredSermons.length} {filteredSermons.length === 1 ? 'sermon' : 'sermons'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSermons.map((sermon) => (
              <Card key={sermon.id} className="shadow-card hover:shadow-divine transition-smooth overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-hope text-worship">{sermon.series}</Badge>
                  </div>
                  <Button
                    size="icon"
                    className="absolute bottom-4 right-4 rounded-full w-12 h-12 bg-primary hover:bg-primary-light shadow-divine"
                  >
                    <Play className="w-6 h-6" />
                  </Button>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                    {sermon.title}
                  </h3>
                  
                  <p className="text-sm text-primary font-medium mb-3">
                    {sermon.preacher}
                  </p>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {sermon.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(sermon.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{sermon.duration}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {sermon.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <Play className="w-4 h-4" />
                      Watch
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSermons.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">
                No sermons found matching your search.
              </p>
              <Button onClick={() => setSearchQuery('')} variant="outline">
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sermons;

import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Video } from 'lucide-react';

const LiveStream = () => {
  const [currentStream, setCurrentStream] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCurrentStream();

    // Subscribe to stream updates
    const channel = supabase
      .channel('live_streams_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'live_streams',
        },
        () => {
          loadCurrentStream();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const loadCurrentStream = async () => {
    const { data } = await supabase
      .from('live_streams')
      .select('*')
      .eq('is_live', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    setCurrentStream(data);
    setLoading(false);
  };

  const getEmbedUrl = (url: string, type: string) => {
    if (type === 'youtube') {
      const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    } else if (type === 'facebook') {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}`;
    } else if (type === 'vimeo') {
      const videoId = url.split('/').pop();
      return `https://player.vimeo.com/video/${videoId}`;
    }
    return url;
  };

  if (loading) {
    return (
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-1/2" />
            <div className="h-64 bg-muted rounded" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentStream) {
    return (
      <Card className="shadow-card border-2 border-dashed">
        <CardContent className="p-12 text-center">
          <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Live Stream</h3>
          <p className="text-muted-foreground">
            Check back soon for our next live service or event
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-royal overflow-hidden">
      <CardHeader className="bg-gradient-royal text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl text-primary-foreground">{currentStream.title}</CardTitle>
            {currentStream.description && (
              <CardDescription className="text-primary-foreground/80 mt-2">
                {currentStream.description}
              </CardDescription>
            )}
          </div>
          <Badge variant="destructive" className="animate-pulse">
            ● LIVE
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative pb-[56.25%] h-0">
          <iframe
            src={getEmbedUrl(currentStream.stream_url, currentStream.stream_type)}
            className="absolute top-0 left-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={currentStream.title}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default LiveStream;

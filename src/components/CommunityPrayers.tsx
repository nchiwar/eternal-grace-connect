import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Heart, User } from 'lucide-react';

const CommunityPrayers = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [prayers, setPrayers] = useState<any[]>([]);
  const [userPrayers, setUserPrayers] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadPrayers();
      loadUserPrayers();

      // Subscribe to prayer updates
      const channel = supabase
        .channel('prayer_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'prayer_requests',
          },
          () => {
            loadPrayers();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user]);

  const loadPrayers = async () => {
    const { data } = await supabase
      .from('prayer_requests')
      .select('*, profiles(full_name)')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (data) setPrayers(data);
    setLoading(false);
  };

  const loadUserPrayers = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('prayers')
      .select('prayer_request_id')
      .eq('user_id', user.id);

    if (data) {
      setUserPrayers(new Set(data.map((p) => p.prayer_request_id)));
    }
  };

  const handlePray = async (prayerId: string) => {
    if (!user) {
      toast({
        title: 'Sign in required',
        description: 'Please sign in to pray for requests',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('prayers')
      .insert({
        prayer_request_id: prayerId,
        user_id: user.id,
      });

    if (error) {
      if (error.code === '23505') {
        toast({
          title: 'Already prayed',
          description: 'You have already prayed for this request',
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to record prayer',
          variant: 'destructive',
        });
      }
    } else {
      toast({
        title: 'Prayer recorded',
        description: 'Thank you for praying with us',
      });
      loadPrayers();
      loadUserPrayers();
    }
  };

  if (!user) {
    return (
      <Card className="shadow-card">
        <CardContent className="p-12 text-center">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Join Our Prayer Community</h3>
          <p className="text-muted-foreground mb-4">
            Sign in to see and pray for community prayer requests
          </p>
          <Button asChild>
            <a href="/auth">Sign In</a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-muted rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (prayers.length === 0) {
    return (
      <Card className="shadow-card">
        <CardContent className="p-12 text-center">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Prayer Requests Yet</h3>
          <p className="text-muted-foreground">
            Be the first to share a prayer request with the community
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Community Prayer Requests</h2>
      {prayers.map((prayer) => (
        <Card key={prayer.id} className="shadow-card">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg">{prayer.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <User className="w-3 h-3" />
                  {prayer.is_anonymous ? 'Anonymous' : prayer.profiles?.full_name}
                </CardDescription>
              </div>
              <Badge variant="outline" className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {prayer.prayed_count} prayed
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">{prayer.description}</p>
            <Button
              onClick={() => handlePray(prayer.id)}
              disabled={userPrayers.has(prayer.id)}
              variant={userPrayers.has(prayer.id) ? 'outline' : 'default'}
              className="w-full sm:w-auto"
            >
              <Heart className="w-4 h-4 mr-2" />
              {userPrayers.has(prayer.id) ? 'Prayed' : 'Pray for This'}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default CommunityPrayers;

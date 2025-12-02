import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Shield, Video, Users, Heart, BarChart } from 'lucide-react';

const Admin = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(true);
  const [prayerRequests, setPrayerRequests] = useState<any[]>([]);
  const [streams, setStreams] = useState<any[]>([]);

  // Stream form state
  const [streamTitle, setStreamTitle] = useState('');
  const [streamDescription, setStreamDescription] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const [streamType, setStreamType] = useState('youtube');
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const checkAdminRole = async () => {
      if (!user) {
        navigate('/auth');
        return;
      }

      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();

      if (error || !data) {
        toast({
          title: 'Access Denied',
          description: 'You do not have permission to access the admin dashboard.',
          variant: 'destructive',
        });
        navigate('/');
        return;
      }

      setIsAdmin(true);
      setCheckingAdmin(false);
      loadData();
    };

    if (!loading) {
      checkAdminRole();
    }
  }, [user, loading, navigate]);

  const loadData = async () => {
    // Load prayer requests
    const { data: requests } = await supabase
      .from('prayer_requests')
      .select('*, profiles(full_name)')
      .order('created_at', { ascending: false });
    
    if (requests) setPrayerRequests(requests);

    // Load streams
    const { data: streamData } = await supabase
      .from('live_streams')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (streamData) setStreams(streamData);
  };

  const handleApprovePrayer = async (id: string) => {
    const { error } = await supabase
      .from('prayer_requests')
      .update({ status: 'approved' })
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to approve prayer request',
        variant: 'destructive',
      });
    } else {
      toast({ title: 'Prayer request approved' });
      loadData();
    }
  };

  const handleRejectPrayer = async (id: string) => {
    const { error } = await supabase
      .from('prayer_requests')
      .update({ status: 'archived' })
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to archive prayer request',
        variant: 'destructive',
      });
    } else {
      toast({ title: 'Prayer request archived' });
      loadData();
    }
  };

  const handleCreateStream = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase
      .from('live_streams')
      .insert({
        title: streamTitle,
        description: streamDescription,
        stream_url: streamUrl,
        stream_type: streamType,
        is_live: isLive,
      });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to create stream',
        variant: 'destructive',
      });
    } else {
      toast({ title: 'Stream created successfully' });
      setStreamTitle('');
      setStreamDescription('');
      setStreamUrl('');
      setIsLive(false);
      loadData();
    }
  };

  const handleToggleStream = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('live_streams')
      .update({ is_live: !currentStatus })
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update stream status',
        variant: 'destructive',
      });
    } else {
      toast({ title: 'Stream status updated' });
      loadData();
    }
  };

  if (loading || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 pt-32 pb-20">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-muted-foreground">Manage your church's digital presence</p>
        </div>

        <Tabs defaultValue="prayer" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="prayer">
              <Heart className="w-4 h-4 mr-2" />
              Prayer Requests
            </TabsTrigger>
            <TabsTrigger value="streams">
              <Video className="w-4 h-4 mr-2" />
              Live Streams
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prayer" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Prayer Request Moderation</CardTitle>
                <CardDescription>Review and approve prayer requests from members</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Prayed</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {prayerRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>
                          {request.is_anonymous ? 'Anonymous' : request.profiles?.full_name}
                        </TableCell>
                        <TableCell className="font-medium">{request.title}</TableCell>
                        <TableCell className="max-w-xs truncate">{request.description}</TableCell>
                        <TableCell>
                          <Badge variant={request.status === 'approved' ? 'default' : 'secondary'}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{request.prayed_count}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {request.status !== 'approved' && (
                              <Button
                                size="sm"
                                onClick={() => handleApprovePrayer(request.id)}
                              >
                                Approve
                              </Button>
                            )}
                            {request.status !== 'archived' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleRejectPrayer(request.id)}
                              >
                                Archive
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="streams" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Create New Stream</CardTitle>
                <CardDescription>Add a new live stream or video</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateStream} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="stream-title">Stream Title</Label>
                    <Input
                      id="stream-title"
                      value={streamTitle}
                      onChange={(e) => setStreamTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stream-description">Description</Label>
                    <Textarea
                      id="stream-description"
                      value={streamDescription}
                      onChange={(e) => setStreamDescription(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stream-url">Stream URL</Label>
                    <Input
                      id="stream-url"
                      type="url"
                      value={streamUrl}
                      onChange={(e) => setStreamUrl(e.target.value)}
                      placeholder="https://youtube.com/watch?v=..."
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stream-type">Stream Type</Label>
                    <Select value={streamType} onValueChange={setStreamType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="youtube">YouTube</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="vimeo">Vimeo</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="is-live"
                      checked={isLive}
                      onChange={(e) => setIsLive(e.target.checked)}
                      className="rounded"
                    />
                    <Label htmlFor="is-live">Mark as Live</Label>
                  </div>
                  <Button type="submit">Create Stream</Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Existing Streams</CardTitle>
                <CardDescription>Manage your live streams and videos</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {streams.map((stream) => (
                      <TableRow key={stream.id}>
                        <TableCell className="font-medium">{stream.title}</TableCell>
                        <TableCell>{stream.stream_type}</TableCell>
                        <TableCell>
                          <Badge variant={stream.is_live ? 'default' : 'secondary'}>
                            {stream.is_live ? 'Live' : 'Offline'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleStream(stream.id, stream.is_live)}
                          >
                            {stream.is_live ? 'Set Offline' : 'Set Live'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View and manage church members</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">User management features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics Dashboard</CardTitle>
                <CardDescription>Track engagement and growth metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Analytics dashboard coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;

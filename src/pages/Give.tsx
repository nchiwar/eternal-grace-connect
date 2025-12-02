import { useState } from 'react';
import { Heart, CreditCard, Smartphone, Shield, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import givingImage from '@/assets/giving.jpg';

const Give = () => {
  const { toast } = useToast();
  const [donationType, setDonationType] = useState('tithe');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleDonation = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This will connect to Django API and payment gateway
    toast({
      title: 'Processing Donation',
      description: 'Redirecting to secure payment gateway...',
    });
  };

  const quickAmounts = [1000, 5000, 10000, 25000, 50000];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-divine">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hope/20 backdrop-blur-sm border border-hope/30 mb-6">
            <Heart className="w-4 h-4 text-hope" />
            <span className="text-sm text-primary-foreground">Secure & Transparent Giving</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Support God's Work
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Your generosity enables us to reach souls, serve our community, and advance the Kingdom of God
          </p>
        </div>
      </section>

      {/* Giving Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <Card className="shadow-divine">
              <CardHeader>
                <CardTitle className="text-2xl">Make a Donation</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDonation} className="space-y-6">
                  {/* Donation Type */}
                  <div>
                    <Label className="text-base mb-3 block">Giving Purpose</Label>
                    <RadioGroup value={donationType} onValueChange={setDonationType}>
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                        <RadioGroupItem value="tithe" id="tithe" />
                        <Label htmlFor="tithe" className="cursor-pointer flex-1">
                          <div className="font-semibold">Tithe (10%)</div>
                          <div className="text-sm text-muted-foreground">Honor God with the first fruits</div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                        <RadioGroupItem value="offering" id="offering" />
                        <Label htmlFor="offering" className="cursor-pointer flex-1">
                          <div className="font-semibold">Offering</div>
                          <div className="text-sm text-muted-foreground">General church support</div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                        <RadioGroupItem value="missions" id="missions" />
                        <Label htmlFor="missions" className="cursor-pointer flex-1">
                          <div className="font-semibold">Missions</div>
                          <div className="text-sm text-muted-foreground">Support evangelism & outreach</div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                        <RadioGroupItem value="special" id="special" />
                        <Label htmlFor="special" className="cursor-pointer flex-1">
                          <div className="font-semibold">Special Projects</div>
                          <div className="text-sm text-muted-foreground">Building, equipment & special needs</div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Amount */}
                  <div>
                    <Label htmlFor="amount" className="text-base mb-3 block">Amount (NGN)</Label>
                    <div className="grid grid-cols-5 gap-2 mb-3">
                      {quickAmounts.map((amt) => (
                        <Button
                          key={amt}
                          type="button"
                          variant={amount === amt.toString() ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setAmount(amt.toString())}
                        >
                          ₦{amt.toLocaleString()}
                        </Button>
                      ))}
                    </div>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                      className="text-lg h-12"
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <Label className="text-base mb-3 block">Payment Method</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="cursor-pointer flex-1 flex items-center gap-2">
                          <CreditCard className="w-5 h-5" />
                          <span>Debit/Credit Card</span>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-accent transition-smooth cursor-pointer">
                        <RadioGroupItem value="bank" id="bank" />
                        <Label htmlFor="bank" className="cursor-pointer flex-1 flex items-center gap-2">
                          <Smartphone className="w-5 h-5" />
                          <span>Bank Transfer</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2">
                    <Heart className="w-5 h-5" />
                    Proceed to Payment
                  </Button>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                    <Shield className="w-4 h-4" />
                    <span>Secured with 256-bit encryption</span>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Info Section */}
            <div className="space-y-6">
              <div>
                <img
                  src={givingImage}
                  alt="Giving"
                  className="w-full h-64 object-cover rounded-2xl shadow-card mb-6"
                />
                
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Why Give?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Your faithful giving makes it possible for Eternal Grace Fellowship to fulfill our mission of 
                  reaching the lost, teaching the Word, and serving our community with the love of Christ.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      title: 'Biblical Foundation',
                      description: '"Bring the whole tithe into the storehouse..." - Malachi 3:10',
                    },
                    {
                      title: 'Community Impact',
                      description: 'Support outreach programs, feeding initiatives, and welfare services',
                    },
                    {
                      title: 'Kingdom Advancement',
                      description: 'Fund missions, evangelism, and church planting efforts',
                    },
                    {
                      title: 'Transparent Stewardship',
                      description: 'All donations are tracked and used responsibly for God\'s work',
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bank Details Card */}
              <Card className="bg-muted border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Direct Bank Transfer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Bank Name:</span>
                    <span className="font-semibold ml-2">First Bank Nigeria</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Account Name:</span>
                    <span className="font-semibold ml-2">Eternal Grace Fellowship</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Account Number:</span>
                    <span className="font-semibold ml-2">0123456789</span>
                  </div>
                  <p className="text-xs text-muted-foreground pt-2">
                    Please send proof of payment to finance@eternalgrace.org
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Give;

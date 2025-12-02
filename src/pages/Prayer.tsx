import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PrayerRequestForm from '@/components/PrayerRequestForm';
import CommunityPrayers from '@/components/CommunityPrayers';

const Prayer = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-hero text-primary-foreground py-24 pt-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Prayer Requests</h1>
              <p className="text-xl text-primary-foreground/90">
                Share your burdens, lift up others, and experience the power of prayer together
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <PrayerRequestForm />
                <div className="bg-muted/50 rounded-lg p-8">
                  <h2 className="text-2xl font-bold mb-4">About Prayer Requests</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Submit your prayer requests to our community of believers. All requests are
                      reviewed by our prayer team before being shared.
                    </p>
                    <p>
                      Choose to share anonymously or with your name. Either way, our community
                      will be praying for you.
                    </p>
                    <p className="font-semibold text-foreground">
                      "The prayer of a righteous person is powerful and effective." - James 5:16
                    </p>
                  </div>
                </div>
              </div>

              <CommunityPrayers />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Prayer;

import Link from 'next/link';
import { Briefcase, DollarSign, Users } from 'lucide-react';
import Image from 'next/image';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ForPhotographersPage() {
    const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[400px] w-full">
            {heroImage && (
                <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
                />
            )}
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
                <h1 className="font-headline text-4xl font-bold md:text-6xl">
                    Grow Your Photography Business
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-gray-200">
                    Join CaptureMemory to connect with new clients, manage your bookings, and showcase your best work.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/signup">Get Started Today</Link>
                </Button>
            </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">
                Why Join CaptureMemory?
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                We provide the tools you need to succeed.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Users className="h-6 w-6" />
                    </div>
                  <CardTitle className="font-headline mt-4">Reach More Clients</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get discovered by thousands of customers looking for photographers for their events, portraits, and more.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Briefcase className="h-6 w-6" />
                    </div>
                  <CardTitle className="font-headline mt-4">Streamline Your Workflow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Manage your bookings, availability, and client communication all in one place. Spend less time on admin, more time shooting.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <DollarSign className="h-6 w-6" />
                    </div>
                  <CardTitle className="font-headline mt-4">Secure & Easy Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our integrated payment system ensures you get paid securely and on time for every booking you complete.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-muted py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold">
              Ready to Take Your Business to the Next Level?
            </h2>
            <p className="mt-2 text-lg text-muted-foreground mx-auto max-w-xl">
                Create your profile in minutes and start connecting with clients who love your work.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/signup">Sign Up as a Photographer</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

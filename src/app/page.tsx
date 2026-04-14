import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Search } from 'lucide-react';

import { photographers } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PhotographerCard } from '@/components/photographer-card';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[500px] w-full">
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
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-4xl font-bold md:text-6xl">
              Capture Your Moments
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
              Find and book professional photographers for any occasion.
            </p>
            <div className="mt-8 w-full max-w-2xl rounded-lg bg-white/20 p-4 backdrop-blur-sm">
              <form action="/search" className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input
                    type="text"
                    name="q"
                    placeholder="Wedding, Portrait, Event..."
                    className="w-full rounded-md bg-white py-3 pl-10 pr-4 text-gray-900"
                  />
                </div>
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input
                    type="text"
                    name="location"
                    placeholder="Anywhere"
                    className="w-full rounded-md bg-white py-3 pl-10 pr-4 text-gray-900"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full md:w-auto"
                >
                  Search
                </Button>
              </form>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">
                Featured Photographers
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Discover top-rated talent for your next photo shoot.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {photographers.slice(0, 3).map((photographer) => (
                <PhotographerCard
                  key={photographer.id}
                  photographer={photographer}
                />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild variant="outline" size="lg">
                <Link href="/search">
                  Explore More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

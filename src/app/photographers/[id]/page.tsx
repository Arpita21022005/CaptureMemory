import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check, Mail, MapPin, Phone } from 'lucide-react';

import { photographers } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { StarRating } from '@/components/star-rating';
import { PaymentButton } from '@/components/payment-button';

export async function generateStaticParams() {
  return photographers.map((photographer) => ({
    id: photographer.id,
  }));
}

export default function PhotographerProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const photographer = photographers.find((p) => p.id === params.id);

  if (!photographer) {
    notFound();
  }

  const avatar = PlaceHolderImages.find(
    (img) => img.id === photographer.avatarImageId
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-muted/20">
        <div className="container mx-auto px-4 py-8">
          {/* Profile Header */}
          <Card>
            <CardHeader className="relative h-48 bg-muted p-0">
              {photographer.portfolioImageIds[0] && (
                <Image
                  src={
                    PlaceHolderImages.find(
                      (img) => img.id === photographer.portfolioImageIds[0]
                    )?.imageUrl || ''
                  }
                  alt="Portfolio sample"
                  fill
                  className="object-cover opacity-20"
                />
              )}
            </CardHeader>
            <CardContent className="relative -mt-16 flex flex-col items-start gap-6 p-6 md:flex-row">
              <Avatar className="h-32 w-32 border-4 border-card">
                {avatar && <AvatarImage src={avatar.imageUrl} alt={photographer.name}/>}
                <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="font-headline text-3xl font-bold">
                  {photographer.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {photographer.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <StarRating rating={photographer.rating} />
                    <span className="text-sm font-medium">
                      {photographer.rating.toFixed(1)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ({photographer.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {photographer.specialties.map((spec) => (
                    <Badge key={spec} variant="secondary">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
                <PaymentButton
                    packageInfo={photographer.packages[0]}
                    photographer={photographer}
                    size="lg"
                >
                    Book Now
                </PaymentButton>
                <Button size="lg" variant="outline">
                  <Mail className="mr-2 h-4 w-4" /> Message
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              {/* About Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{photographer.bio}</p>
                </CardContent>
              </Card>

              {/* Portfolio and Packages */}
              <Tabs defaultValue="portfolio">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                  <TabsTrigger value="packages">Packages</TabsTrigger>
                </TabsList>
                <TabsContent value="portfolio" className="mt-6">
                  <Card>
                    <CardContent className="p-2 md:p-6">
                      <Carousel>
                        <CarouselContent>
                          {photographer.portfolioImageIds.map((id) => {
                            const image = PlaceHolderImages.find(
                              (img) => img.id === id
                            );
                            if (!image) return null;
                            return (
                              <CarouselItem
                                key={id}
                                className="md:basis-1/2 lg:basis-1/3"
                              >
                                <div className="relative aspect-[4/3] w-full">
                                  <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    fill
                                    className="rounded-lg object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    data-ai-hint={image.imageHint}
                                  />
                                </div>
                              </CarouselItem>
                            );
                          })}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="packages" className="mt-6">
                  <div className="space-y-4">
                    {photographer.packages.map((pkg) => (
                      <Card key={pkg.id}>
                        <CardHeader className="flex flex-row items-start justify-between">
                          <div>
                            <CardTitle>{pkg.name}</CardTitle>
                            <CardDescription className="mt-1">
                              {pkg.description}
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <p className="font-headline text-2xl font-bold">
                              ${pkg.price}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              starting from
                            </p>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2 text-sm text-muted-foreground">
                            {pkg.features.map((feature, i) => (
                              <li key={i} className="flex items-center">
                                <Check className="mr-2 h-4 w-4 text-primary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                        <CardFooter>
                          <PaymentButton
                            packageInfo={pkg}
                            photographer={photographer}
                            className="w-full"
                          >
                            Select Package
                          </PaymentButton>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar with Reviews */}
            <div className="space-y-8 lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Reviews</CardTitle>
                  <CardDescription>
                    What clients are saying.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {photographer.reviews.map((review) => (
                    <div key={review.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">
                          {review.customerName}
                        </span>
                        <StarRating rating={review.rating} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        &quot;{review.comment}&quot;
                      </p>
                      <p className="text-xs text-muted-foreground/70">
                        {new Date(review.date).toLocaleDateString()}
                      </p>
                      <Separator />
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    Show All Reviews
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

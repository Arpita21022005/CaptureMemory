import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

import type { Photographer } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/star-rating';

interface PhotographerCardProps {
  photographer: Photographer;
}

export function PhotographerCard({ photographer }: PhotographerCardProps) {
  const avatar = PlaceHolderImages.find(
    (img) => img.id === photographer.avatarImageId
  );
  const portfolioImage = PlaceHolderImages.find(
    (img) => img.id === photographer.portfolioImageIds[0]
  );

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/10">
      <Link href={`/photographers/${photographer.id}`} className="block">
        <div className="relative h-48 w-full">
          {portfolioImage && (
            <Image
              src={portfolioImage.imageUrl}
              alt={portfolioImage.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={portfolioImage.imageHint}
            />
          )}
        </div>
      </Link>
      <CardHeader className="flex-row items-center gap-4">
        <Link href={`/photographers/${photographer.id}`} className="-mt-12">
          <Avatar className="h-20 w-20 border-4 border-card">
            {avatar && <AvatarImage src={avatar.imageUrl} alt={photographer.name} />}
            <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1">
          <Link href={`/photographers/${photographer.id}`}>
            <h3 className="font-headline text-lg font-semibold hover:text-primary">
              {photographer.name}
            </h3>
          </Link>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {photographer.location}
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex items-center gap-2">
          <StarRating rating={photographer.rating} />
          <span className="text-sm text-muted-foreground">
            ({photographer.reviewCount} reviews)
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex flex-wrap gap-2">
          {photographer.specialties.map((spec) => (
            <Badge key={spec} variant="secondary">
              {spec}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}

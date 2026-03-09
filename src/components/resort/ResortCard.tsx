import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { Resort } from "@/types/resort";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ResortCard({ resort }: { resort: Resort }) {
  return (
    <Card className="overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 w-full">
        <Image src={resort.images[0]} alt={resort.name} fill className="object-cover" />
      </div>
      <CardContent className="space-y-3 pt-5">
        <h3 className="text-xl font-semibold">{resort.name}</h3>
        <p className="flex items-center gap-1 text-sm text-slate-600">
          <MapPin className="h-4 w-4" /> {resort.location}
        </p>
        <p className="line-clamp-2 text-sm text-slate-600">{resort.description}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-amber-700">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {resort.rating} ({resort.reviewCount})
          </span>
          <span className="font-semibold text-primary">From ${resort.priceFrom}/night</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/resorts/${resort.slug}`}>View Resort</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

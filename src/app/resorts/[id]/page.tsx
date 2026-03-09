import Link from "next/link";
import { notFound } from "next/navigation";
import { resorts } from "@/lib/data";
import { ResortGallery } from "@/components/resort/ResortGallery";
import { RoomCard } from "@/components/resort/RoomCard";
import { Button } from "@/components/ui/Button";

export default function ResortDetailsPage({ params }: { params: { id: string } }) {
  const resort = resorts.find((item) => item.slug === params.id);

  if (!resort) notFound();

  return (
    <section className="container py-12">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold md:text-4xl">{resort.name}</h1>
          <p className="mt-1 text-slate-600">{resort.location}</p>
        </div>
        <Button asChild>
          <Link href="/booking">Book Now</Link>
        </Button>
      </div>

      <ResortGallery images={resort.images} alt={resort.name} />

      <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-2xl font-semibold">About This Resort</h2>
          <p className="mt-3 text-slate-700">{resort.description}</p>

          <h3 className="mt-8 text-xl font-semibold">Room Types</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {resort.rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border bg-white p-6 shadow-soft">
          <h3 className="text-lg font-semibold">Amenities</h3>
          <ul className="mt-4 list-inside list-disc space-y-2 text-slate-600">
            {resort.amenities.map((amenity) => (
              <li key={amenity}>{amenity}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

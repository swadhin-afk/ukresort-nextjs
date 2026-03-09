import { BedDouble, Users } from "lucide-react";
import { RoomType } from "@/types/resort";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function RoomCard({ room }: { room: RoomType }) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-3 pt-6">
        <h4 className="text-lg font-semibold">{room.name}</h4>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Users className="h-4 w-4" /> {room.capacity} Guests
          </span>
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-4 w-4" /> {room.bedType}
          </span>
        </div>
        <ul className="list-inside list-disc text-sm text-slate-600">
          {room.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="flex items-center justify-between pt-2">
          <p className="font-semibold text-primary">${room.pricePerNight}/night</p>
          <Button size="sm">Book Now</Button>
        </div>
      </CardContent>
    </Card>
  );
}

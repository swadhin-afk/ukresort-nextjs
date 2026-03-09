import Image from "next/image";

export function ImageGallery({ images, alt }: { images: string[]; alt: string }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div className="relative h-72 overflow-hidden rounded-2xl sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:h-full">
        <Image src={images[0]} alt={alt} fill className="object-cover" />
      </div>
      {images.slice(1).map((img, index) => (
        <div key={img + index} className="relative h-40 overflow-hidden rounded-2xl">
          <Image src={img} alt={`${alt} ${index + 2}`} fill className="object-cover" />
        </div>
      ))}
    </section>
  );
}

export function ResortGallery({ images, alt }: { images: string[]; alt: string }) {
  return <ImageGallery images={images} alt={alt} />;
}

export default function FacilitiesPage() {
  return (
    <div className="bg-slate-100">
      <section className="relative isolate h-[48vh] overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(180deg, rgba(15,23,42,0.55), rgba(15,23,42,0.55)), url(https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=2100&q=80)" }} />
        <div className="container flex h-full items-center justify-center pt-16 text-center text-white"><h1 className="text-5xl font-extrabold md:text-7xl">Facilities</h1></div>
      </section>
      <section className="container py-16 md:py-20">
        <h2 className="text-center text-4xl font-bold text-slate-900">Facilities</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["Swimming Pool", "Conference Hall", "Kids Play Zone", "Restaurant", "Banquet Lawn", "Free WiFi", "Room Service", "Parking"].map((item) => (<div key={item} className="rounded-xl bg-white px-4 py-4 text-center font-medium text-slate-800 shadow-soft">{item}</div>))}</div>
      </section>
    </div>
  );
}

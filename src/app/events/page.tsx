export default function EventsPage() {
  return (
    <div className="bg-slate-100">
      <section className="relative isolate h-[58vh] overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(180deg, rgba(15,23,42,0.55), rgba(15,23,42,0.55)), url(https://images.unsplash.com/photo-1519167758481-83f29cacf1d5?auto=format&fit=crop&w=2100&q=80)" }} />
        <div className="container flex h-full items-center justify-center pt-16 text-center text-white"><h1 className="text-5xl font-extrabold md:text-7xl">Events</h1></div>
      </section>
      <section className="container py-16 md:py-20 text-center">
        <h2 className="text-4xl font-bold text-slate-900">Events & Celebrations</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-700">Host weddings, corporate gatherings, and private functions with dedicated event support and customized arrangements.</p>
      </section>
    </div>
  );
}

import Search from "@/components/search/Search";

export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[url('/hero-bg.jpg')] bg-cover bg-center">

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

      <div className="relative container pb-16">

        <div className="max-w-4xl mx-auto text-center space-y-6">

          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-white text-sm backdrop-blur">
            ✨ Trusted by 10k+ travelers
          </span>

          <h1 className="font-extrabold text-4xl lg:text-6xl text-white leading-tight">
            Hotels for{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Memorable Moments
            </span>
            <br />
            Rich in Emotions
          </h1>

          <p className="text-gray-200 max-w-2xl mx-auto">
            Discover 459 premium rooms across Indonesia — delivering comfort and
            experiences equivalent to 5-star hotels.
          </p>

          {/* Search Box Wrapper */}
          <div className="mt-10 bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-6">
            <Search />
          </div>

        </div>
      </div>
    </section>
  );
}

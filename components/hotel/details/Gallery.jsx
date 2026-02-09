import Image from "next/image";

const Gallery = ({ gallery }) => {
  if (!gallery.length) return null;

  const mainImage = gallery[0];
  const restImages = gallery.slice(1, 5);

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 rounded-2xl overflow-hidden">

        {/* Main Image */}
        <div className="md:col-span-2 md:row-span-2 relative group">
          <Image
            src={mainImage}
            alt="Main hotel"
            fill
            className="object-cover group-hover:scale-105 transition"
          />
        </div>

        {/* Small Images */}
        {restImages.map((img, i) => (
          <div key={i} className="relative h-[200px] group">
            <Image
              src={img}
              alt="hotel preview"
              fill
              className="object-cover group-hover:scale-105 transition"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;

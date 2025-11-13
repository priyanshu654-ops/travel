type TripCardProps = {
  image: string;
  title: string;
  category: string;
  description: string;
};

export default function TripCard({
  image,
  title,
  category,
  description,
}: TripCardProps) {
  return (
    <div className="relative min-w-[220px] min-h-[160px] rounded-lg overflow-hidden shadow-md hover:shadow-xl transform transition-all duration-500 hover:scale-105 group">
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-28 object-cover group-hover:scale-110 transition-transform duration-700"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-2">
        <h2 className="text-orange-400 text-[10px] font-semibold uppercase tracking-wide">
          {category}
        </h2>
        <h3 className="text-white text-sm font-bold leading-tight">
          {title}
        </h3>
        <p className="text-gray-300 text-[10px] mt-1 line-clamp-2">
          {description}
        </p>
      </div>

      {/* Floating category tag */}
      <span className="absolute top-2 left-2 bg-orange-500/90 backdrop-blur-sm text-white text-[9px] font-semibold px-1.5 py-[2px] rounded-full shadow-md">
        {category}
      </span>

      {/* Glow ring */}
      <div className="absolute inset-0 rounded-lg ring-2 ring-transparent group-hover:ring-orange-400/70 transition-all duration-500"></div>
    </div>
  );
}

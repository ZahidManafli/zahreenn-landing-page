function FeatureRow({ image, title, subtitle, description, reverse }) {
  return (
    <div className={`flex flex-col lg:flex-row items-center my-12 ${reverse ? "lg:flex-row-reverse" : ""} gap-8`}>
      {/* Image */}
      <div className="lg:w-1/2">
        <img src={image} alt={title} className="w-full rounded-lg" />
      </div>

      {/* Text */}
      <div className="lg:w-1/2 space-y-4">
        <p className="text-sm text-cyan-500 font-semibold">{title}</p>
        <h3 className="text-2xl lg:text-3xl font-bold">{subtitle}</h3>
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default FeatureRow;

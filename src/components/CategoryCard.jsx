const CategoryCard = ({ title, items }) => {
  return (
    <div
      className="bg-white p-4 rounded shadow
      h-[420px] flex flex-col"
    >
      {/* Title */}
      <h2 className="font-bold text-lg mb-4">
        {title}
      </h2>

      {/* 2x2 Product Grid */}
      <div className="grid grid-cols-2 gap-4 flex-1">
        {items.slice(0, 4).map((item) => (
          <div
            key={item._id}
            className="text-sm"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-24 w-full object-contain mb-2"
            />
            <p className="leading-tight">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-3">
        <span className="text-blue-600 text-sm cursor-pointer">
          See more
        </span>
      </div>
    </div>
  );
};

export default CategoryCard;

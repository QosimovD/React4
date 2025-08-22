const Card = ({ image, title, description, price }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center">
      <img src={image} alt={title} className="w-40 h-40 mb-4 object-contain" />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <div className="text-gray-600 mb-4 text-sm leading-relaxed">{description}</div>
      <span className="bg-gray-200 text-sm font-semibold px-4 py-2 rounded">
        {price} <span className="text-gray-500 text-xs">per month</span>
      </span>
    </div>
  );
};

export default Card;

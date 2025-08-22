const Partners = ({ image, title, description, button, className }) => {
  return (
    <div className={`p-6 rounded-xl shadow-md ${className}`}>
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-contain mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 whitespace-pre-line">{description}</p>
      <button className="mt-4 px-5 py-2 bg-[#263238] text-white rounded-lg hover:bg-[#37474F] transition">
        {button}
      </button>
    </div>
  );
};

export default Partners;

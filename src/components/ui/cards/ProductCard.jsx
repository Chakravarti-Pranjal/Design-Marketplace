import { FaStar, FaShoppingCart } from "react-icons/fa";

export default function ProductCard({
  image,
  title,
  author,
  authorImg,
  price,
  ratings,
  ratingCount,
  sales,
  showDiscount = false,
}) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition  w-[368px] h-[500px]">
      <div className="relative">
        <img
        src={image}
        alt={title}
        className="rounded-t-md w-full h-66 object-cover mb-3"
      />

      {showDiscount && <p className="rounded-full px-2 py-0.5 shadow shadow-white border border-white absolute top-2 left-2 text-white">50% OFF</p>}
      </div>

      <div className="p-4">
      <h3 className="text-[1.7rem] font-bold leading-tight mb-1">{title}</h3>
      <p className=" text-gray-500 mb-2">
        <img
          src={authorImg}
          alt={author}
          className="w-6 h-6 rounded-full inline-block mr-2" />
        By {author}
      </p>

      <p className="text-3xl font-bold text-black mb-2">${price}</p>

      <div className="flex  justify-between mt-2">
          <div>
            <div className="flex items-center text-yellow-500 text-sm ">
              {Array(5)
                .fill()
                .map((_, i) => (
                  <FaStar key={i} className={i < ratings ? "text-yellow-400" : "text-gray-300"} />
                ))}
              <span className="text-gray-600 ml-2">{ratingCount} Ratings</span>
            </div>

            <p className="text-sm text-gray-600">{sales} Sales</p>
          </div>
          <div className="flex gap-2">
            <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-1 rounded cursor-pointer">
              Buy Now
            </button>
            <button className="border border-green-500 text-green-500 px-2 py-1 rounded cursor-pointer">
              <FaShoppingCart />
            </button>
          </div>
      </div>
      </div>
    </div>
  );
}

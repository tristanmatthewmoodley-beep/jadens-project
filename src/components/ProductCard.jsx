import { Star, ShoppingCart } from 'lucide-react'

const ProductCard = ({ product }) => {
  const { name, price, image, rating, category } = product

  return (
    <div className="card group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <div className="w-full h-48 bg-car-light-gray flex items-center justify-center">
          {/* Placeholder for product image */}
          <div className="text-gray-500 text-center">
            <div className="w-16 h-16 mx-auto mb-2 bg-gray-600 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔧</span>
            </div>
            <p className="text-sm">Product Image</p>
          </div>
        </div>
        <div className="absolute top-2 left-2">
          <span className="bg-white text-car-black px-2 py-1 rounded text-xs font-medium">
            {category}
          </span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white group-hover:text-gray-300 transition-colors">
          {name}
        </h3>
        
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={`${
                i < Math.floor(rating) 
                  ? 'text-yellow-400 fill-current' 
                  : 'text-gray-400'
              }`}
            />
          ))}
          <span className="text-sm text-gray-400 ml-2">({rating})</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-white">{price}</span>
          <button className="bg-white text-car-black p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

import { useState } from 'react'
import { Search, Filter, Grid, List } from 'lucide-react'
import ProductCard from '../components/ProductCard'

const Products = () => {
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    'All Categories',
    'Engine',
    'Brakes',
    'Suspension',
    'Lighting',
    'Electrical',
    'Body Parts',
    'Interior',
    'Exhaust'
  ]

  const products = [
    {
      id: 1,
      name: "Premium Brake Pads",
      price: "$89.99",
      image: "/api/placeholder/300/200",
      rating: 4.8,
      category: "Brakes",
      description: "High-performance ceramic brake pads for superior stopping power"
    },
    {
      id: 2,
      name: "High Performance Air Filter",
      price: "$45.99",
      image: "/api/placeholder/300/200",
      rating: 4.9,
      category: "Engine",
      description: "Washable and reusable air filter for improved engine performance"
    },
    {
      id: 3,
      name: "LED Headlight Kit",
      price: "$129.99",
      image: "/api/placeholder/300/200",
      rating: 4.7,
      category: "Lighting",
      description: "Ultra-bright LED headlight conversion kit with easy installation"
    },
    {
      id: 4,
      name: "Sport Suspension Kit",
      price: "$299.99",
      image: "/api/placeholder/300/200",
      rating: 4.6,
      category: "Suspension",
      description: "Adjustable coilover suspension kit for enhanced handling"
    },
    {
      id: 5,
      name: "Performance Exhaust System",
      price: "$199.99",
      image: "/api/placeholder/300/200",
      rating: 4.5,
      category: "Exhaust",
      description: "Stainless steel exhaust system for improved sound and performance"
    },
    {
      id: 6,
      name: "Racing Steering Wheel",
      price: "$159.99",
      image: "/api/placeholder/300/200",
      rating: 4.8,
      category: "Interior",
      description: "Lightweight racing steering wheel with premium leather grip"
    },
    {
      id: 7,
      name: "Cold Air Intake",
      price: "$119.99",
      image: "/api/placeholder/300/200",
      rating: 4.7,
      category: "Engine",
      description: "High-flow cold air intake system for increased horsepower"
    },
    {
      id: 8,
      name: "Carbon Fiber Hood",
      price: "$599.99",
      image: "/api/placeholder/300/200",
      rating: 4.9,
      category: "Body Parts",
      description: "Lightweight carbon fiber hood for weight reduction and style"
    }
  ]

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || 
      product.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Car Parts & Spares
          </h1>
          <p className="text-gray-400 text-lg">
            Browse our extensive collection of premium automotive parts
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-car-gray rounded-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                className="input-field pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <select
                className="input-field"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option 
                    key={category} 
                    value={category === 'All Categories' ? 'all' : category}
                    className="bg-car-gray text-white"
                  >
                    {category}
                  </option>
                ))}
              </select>

              {/* View Mode Toggle */}
              <div className="flex bg-car-light-gray rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${
                    viewMode === 'grid' 
                      ? 'bg-white text-car-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${
                    viewMode === 'list' 
                      ? 'bg-white text-car-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No products found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products

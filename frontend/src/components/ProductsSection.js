import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { mockProducts, categories } from "../mock/products";
import { ShoppingCart, Star, Instagram } from "lucide-react";

const ProductsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const filteredProducts = selectedCategory === "all" 
    ? mockProducts 
    : mockProducts.filter(product => product.category.toLowerCase() === selectedCategory);

  const handleOrderProduct = (product) => {
    const message = `Hi! I'd like to order: ${product.name} (${product.price})`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://instagram.com/sooryaspacelegend`, "_blank");
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-orange-400">Products</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover our carefully curated collection of school essentials, 
            trendy accessories, and fun items that make studying enjoyable!
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105
                ${selectedCategory === category.id 
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-black border-0 shadow-lg shadow-orange-500/25" 
                  : "border-gray-600 text-gray-300 hover:border-orange-500 hover:text-orange-400 bg-transparent"}
              `}
            >
              {category.name}
              <Badge 
                variant="secondary" 
                className="ml-2 bg-white/20 text-current border-0"
              >
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-orange-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10 rounded-3xl overflow-hidden group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.featured && (
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-orange-600 text-black border-0 shadow-lg">
                    <Star className="w-3 h-3 mr-1" />
                    Featured
                  </Badge>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-white text-xl group-hover:text-orange-400 transition-colors duration-300">
                      {product.name}
                    </CardTitle>
                    <Badge variant="outline" className="mt-2 border-orange-500/50 text-orange-400">
                      {product.category}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-400">{product.price}</p>
                    <p className={`text-sm ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <CardDescription className="text-gray-400 mb-6 leading-relaxed">
                  {product.description}
                </CardDescription>

                <Button
                  onClick={() => handleOrderProduct(product)}
                  disabled={!product.inStock}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-semibold py-3 rounded-2xl transition-all duration-300 transform hover:scale-102 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Instagram className="mr-2 h-4 w-4" />
                  {product.inStock ? 'Order on Instagram' : 'Out of Stock'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl text-white mb-2">No products found</h3>
            <p className="text-gray-400">Try selecting a different category</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
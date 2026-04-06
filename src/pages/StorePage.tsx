
import { Search, SlidersHorizontal, Plus, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export function StorePage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Jerseys', 'Souvenirs', 'Accessories', 'Limited Edition'];

  // Temporary placeholder products until the user provides the real ones
  const placeholders = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    name: `Premium Product ${i + 1}`,
    price: (Math.random() * 50 + 20).toFixed(2),
    category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
  }));

  return (
    <div className="min-h-screen pb-20 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(193,39,45,0.06)' }} />
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(212,175,55,0.04)' }} />

      <div className="pt-8 px-5 sm:px-8 lg:px-10 max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: 'rgba(193,39,45,0.1)', border: '1px solid rgba(193,39,45,0.2)' }}>
              <ShoppingBag size={14} className="text-morocco-red" />
              <span className="text-xs font-bold text-morocco-red uppercase tracking-widest">Merchandise</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Official <span className="gold-text-gradient">Store</span>
            </h1>
            <p className="text-gray-400 mt-3 max-w-xl text-sm md:text-base leading-relaxed">
              Gear up for Morocco 2030. Browse our exclusive collection of jerseys, memorabilia, and officially licensed World Cup products.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-morocco-red/50 focus:ring-1 focus:ring-morocco-red/50 transition-all"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center justify-between gap-4 mb-10 overflow-x-auto scrollbar-hide pb-2 border-b border-white/5">
          <div className="flex items-center gap-2 whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-morocco-red text-white shadow-lg shadow-morocco-red/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-gray-300 hover:bg-white/10 transition-colors">
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {placeholders.map((product) => (
            <div 
              key={product.id} 
              className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:border-white/20"
            >
              {/* Image Skeleton / Placeholder */}
              <div className="relative h-64 bg-black/20 flex items-center justify-center p-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <div className="w-full h-full bg-white/5 rounded-2xl flex items-center justify-center border border-dashed border-white/10 relative z-0 group-hover:scale-105 transition-transform duration-500">
                  <ShoppingBag className="w-10 h-10 text-white/10" />
                </div>
                
                {/* Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-morocco-red/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-1 group-hover:text-morocco-red transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4">Official Merchandise</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-white">${product.price}</span>
                  <button className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-morocco-red hover:shadow-lg hover:shadow-morocco-red/30 transition-all duration-300">
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

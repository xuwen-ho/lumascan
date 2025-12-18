// app/shelf/page.js
"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { USER_PROFILE, USER_CABINET, PRODUCT_DATABASE } from '@/lib/mockData';
import { SparklesIcon } from '@heroicons/react/24/outline';

export default function ShelfPage() {
  const user = USER_PROFILE;
  const [cabinet, setCabinet] = useState([]);

  // Load cabinet on mount and set up polling for updates
  useEffect(() => {
    const updateCabinet = () => {
      setCabinet([...USER_CABINET]);
    };
    
    updateCabinet();
    // Poll for updates every second (in a real app, you'd use proper state management)
    const interval = setInterval(updateCabinet, 1000);
    return () => clearInterval(interval);
  }, []);

  // If cabinet is empty, show some default products for demo
  const displayProducts = cabinet.length > 0 ? cabinet : PRODUCT_DATABASE.slice(0, 2);
  
  return (
    <div className="min-h-screen bg-[#FDFBF7] p-8 pt-12 pb-32">
      
      {/* 1. Elegant Header */}
      <header className="mb-10 text-center">
        <p className="text-xs text-[#C5A059] font-bold tracking-[0.2em] uppercase mb-2">Welcome Back</p>
        <h1 className="text-4xl serif text-stone-900 mb-2">{user.name}</h1>
        <div className="inline-block border border-[#C5A059]/30 rounded-full px-4 py-1">
          <span className="text-xs text-stone-500 font-medium tracking-wide">
            Profile: <span className="text-stone-800">{user.skinType}</span>
          </span>
        </div>
      </header>

      {/* 2. The "Cabinet" List */}
      <section>
        <div className="flex items-baseline justify-between mb-6 border-b border-stone-200 pb-2">
            <h2 className="serif text-xl text-stone-800 italic">My Cabinet</h2>
            <span className="text-xs text-stone-400 font-bold tracking-widest uppercase">{displayProducts.length} Items</span>
        </div>

        {displayProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 bg-stone-100 rounded-full flex items-center justify-center">
              <SparklesIcon className="w-8 h-8 text-stone-300" />
            </div>
            <p className="text-stone-400 text-sm mb-2">Your cabinet is empty</p>
            <p className="text-stone-300 text-xs">Scan a product to add it here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {displayProducts.map((product) => {
                const isHarmful = product.notSuitableFor?.includes(user.skinType);
                
                return (
                    <div key={product.id} className="group relative bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-all border-l-4 border-transparent hover:border-[#C5A059]">
                        <div className="flex gap-5">
                            {/* Image Area */}
                            <div className="w-20 h-24 bg-stone-50 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0 border border-stone-100">
                                <Image 
                                  src={product.image} 
                                  alt={product.name}
                                  width={80}
                                  height={96}
                                  className="w-full h-full object-cover"
                                />
                            </div>
                            
                            <div className="flex-1 py-1">
                                <p className="text-[10px] font-bold text-stone-400 tracking-[0.15em] uppercase mb-1">{product.brand}</p>
                                <h3 className="serif text-lg text-stone-900 leading-tight mb-3">{product.name}</h3>
                                
                                {/* Status Tags - Minimalist Pills */}
                                <div className="flex flex-wrap gap-2">
                                    {product.isAuthentic ? (
                                        <span className="inline-flex items-center px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] tracking-wide uppercase font-bold rounded-full">
                                            <SparklesIcon className="w-3 h-3 mr-1" /> Authentic
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center px-2 py-1 bg-red-50 text-red-600 text-[10px] tracking-wide uppercase font-bold rounded-full">
                                           ⚠ Warning
                                        </span>
                                    )}

                                    {isHarmful && (
                                        <span className="inline-flex items-center px-2 py-1 border border-stone-200 text-stone-400 text-[10px] tracking-wide uppercase rounded-full">
                                            Avoid
                                        </span>
                                    )}
                                    
                                    <span className="inline-flex items-center px-2 py-1 bg-stone-100 text-stone-500 text-[10px] tracking-wide uppercase rounded-full">
                                        {product.matchScore}% Match
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { JOURNAL_ENTRIES, PRODUCT_DATABASE } from '@/lib/mockData';

export default function TrackerPage() {
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showDailyLog, setShowDailyLog] = useState(false);

  // Get product details by ID
  const getProduct = (productId) => {
    return PRODUCT_DATABASE.find(p => p.id === productId);
  };

  // Product colors for visualization bars
  const productColors = {
    'lamer_tonic': '#2C5F8D',
    'lamer_cream': '#5B8DB8',
    'skii_essence': '#D4A574',
    'drunk_elephant': '#8B4513',
    'tatcha_dewy': '#C19A6B',
    'augustinus_cream': '#6B8E23'
  };

  const handleImageNavigation = (direction) => {
    if (direction === 'prev' && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    } else if (direction === 'next' && currentImageIndex < JOURNAL_ENTRIES.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#FDFBF7] border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif text-gray-900">December</h1>
          <button 
            onClick={() => setShowDailyLog(!showDailyLog)}
            className={`p-2 rounded-lg transition-colors ${
              showDailyLog ? 'bg-gray-900 text-white' : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round"/>
              <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Image Carousel Section */}
      {!showDailyLog && (
      <div className="px-6 py-8 border-b border-gray-200">
        <div className="relative">
          {/* Main Image Display */}
          <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-4 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p className="text-sm">Skin Photo</p>
                <p className="text-xs mt-1">{JOURNAL_ENTRIES[currentImageIndex].date}</p>
              </div>
            </div>
            
            {/* Add Photo Button */}
            <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-between">
            <button 
              onClick={() => handleImageNavigation('prev')}
              disabled={currentImageIndex === 0}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Image Thumbnails */}
            <div className="flex gap-2 overflow-x-auto flex-1 px-4">
              {JOURNAL_ENTRIES.map((entry, index) => (
                <button
                  key={entry.date}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-12 h-16 bg-gray-200 rounded border-2 transition-all ${
                    currentImageIndex === index ? 'border-gray-700 shadow-md' : 'border-transparent'
                  }`}
                >
                  <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                    {new Date(entry.date).getDate()}
                  </div>
                </button>
              ))}
            </div>

            <button 
              onClick={() => handleImageNavigation('next')}
              disabled={currentImageIndex === JOURNAL_ENTRIES.length - 1}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      )}

      {/* Vertical Timeline */}
      {showDailyLog && (
      <div className="px-6 py-6">
        <h2 className="text-lg font-serif text-gray-900 mb-6">Daily Ritual Log</h2>
        
        {/* Continuous Timeline */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6">
          <div className="relative min-w-max">
            {/* Date markers row */}
            <div className="flex mb-4">
              {JOURNAL_ENTRIES.map((entry, index) => {
                const entryDate = new Date(entry.date);
                const dayName = entryDate.toLocaleDateString('en-US', { weekday: 'short' });
                const dayNum = entryDate.getDate();
                
                return (
                  <div key={entry.date} className="flex-shrink-0 w-24 text-center">
                    <div className="text-2xl font-serif text-gray-900">{dayNum}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">{dayName}</div>
                  </div>
                );
              })}
            </div>

            {/* Timeline base line */}
            <div className="h-px bg-gray-300 mb-6 relative">
              {/* Date markers */}
              {JOURNAL_ENTRIES.map((entry, index) => (
                <div 
                  key={entry.date}
                  className="absolute w-2 h-2 bg-gray-400 rounded-full -top-0.5"
                  style={{ left: `${index * 96 + 44}px` }}
                />
              ))}
            </div>

            {/* Product usage lines */}
            <div className="relative h-64 mb-6">
              {/* Create continuous lines for each product across days */}
              {(() => {
                const productUsageMap = {};
                
                // Build usage map for each product
                JOURNAL_ENTRIES.forEach((entry, dayIndex) => {
                  entry.productsUsed.forEach(productId => {
                    if (!productUsageMap[productId]) {
                      productUsageMap[productId] = [];
                    }
                    productUsageMap[productId].push(dayIndex);
                  });
                });

                // Render lines for each product
                return Object.entries(productUsageMap).map(([productId, dayIndices], lineIndex) => {
                  const product = getProduct(productId);
                  if (!product) return null;

                  // Create continuous segments
                  const segments = [];
                  let segmentStart = dayIndices[0];
                  
                  for (let i = 1; i < dayIndices.length; i++) {
                    if (dayIndices[i] !== dayIndices[i-1] + 1) {
                      // Gap found, end current segment
                      segments.push({ start: segmentStart, end: dayIndices[i-1] });
                      segmentStart = dayIndices[i];
                    }
                  }
                  // Add final segment
                  segments.push({ start: segmentStart, end: dayIndices[dayIndices.length - 1] });

                  return segments.map((segment, segIndex) => {
                    const startX = segment.start * 96 + 12;
                    const width = (segment.end - segment.start + 1) * 96;
                    const yPosition = lineIndex * 40 + 20;

                    return (
                      <div key={`${productId}-${segIndex}`}>
                        {/* Product line */}
                        <div
                          className="absolute h-8 rounded-full cursor-pointer hover:h-10 transition-all opacity-80 hover:opacity-100"
                          style={{
                            left: `${startX}px`,
                            width: `${width}px`,
                            top: `${yPosition}px`,
                            backgroundColor: productColors[productId] || '#888',
                          }}
                          onClick={() => setSelectedEntry(selectedEntry === productId ? null : productId)}
                          title={`${product.brand} - ${product.name}`}
                        />
                        {/* Product label at start */}
                        {segIndex === 0 && (
                          <div
                            className="absolute text-xs text-white font-medium px-2 py-1 truncate max-w-[200px] pointer-events-none"
                            style={{
                              left: `${startX}px`,
                              top: `${yPosition + 6}px`,
                            }}
                          >
                            {product.brand}
                          </div>
                        )}
                      </div>
                    );
                  });
                });
              })()}
            </div>

            {/* Skin photos row */}
            <div className="flex gap-6">
              {JOURNAL_ENTRIES.map((entry, index) => (
                <div key={entry.date} className="flex-shrink-0 w-20">
                  <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                  {/* Skin Condition Tag */}
                  {entry.skinCondition && (
                    <div className="mt-2 text-center px-1 py-0.5 bg-gray-100 rounded text-[10px] text-gray-600">
                      {entry.skinCondition}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add Entry Button */}
        <div className="mt-8 text-center">
          <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-gray-700 text-white rounded-lg font-medium hover:shadow-lg transition-shadow">
            Log Today's Ritual
          </button>
        </div>
      </div>
      )}
    </div>
  );
}

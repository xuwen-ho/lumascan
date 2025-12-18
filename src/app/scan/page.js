// app/scan/page.js
"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PRODUCT_DATABASE, addToCabinet } from '@/lib/mockData';
import SpectralChart from '@/components/SpectralChart';
import { SparklesIcon, XMarkIcon, WifiIcon, CheckCircleIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

// LumaScan Device Component - matches the rose gold device in the image
function LumaScanDevice({ state = 'idle', screenContent = null }) {
  const getScreenDisplay = () => {
    switch (state) {
      case 'idle':
        return (
          <div className="flex items-center justify-center h-full">
             {/* <div className="w-3 h-3 rounded-full bg-stone-500"></div> */}
           </div>
        );
      case 'connecting':
        return (
          <div className="flex items-center justify-center h-full">
            <WifiIcon className="w-10 h-10 text-[#C5A059] animate-pulse" />
          </div>
        );
      case 'connected':
        return (
          <div className="flex flex-col items-center justify-center h-full px-2">
            <CheckCircleIcon className="w-8 h-8 text-green-400 mb-1" />
            <p className="text-[10px] text-green-400 font-medium">Ready</p>
          </div>
        );
      case 'scanning':
        return (
          <div className="flex flex-col items-center justify-center h-full px-2">
            <div className="w-6 h-6 rounded-full border-2 border-[#C5A059] border-t-transparent animate-spin mb-1"></div>
            <p className="text-[10px] text-[#C5A059] font-medium">Scanning...</p>
          </div>
        );
      default:
        return screenContent;
    }
  };

  const getSensorLightColor = () => {
    switch (state) {
      case 'idle':
        return 'bg-stone-700 animate-[pulse_2s_ease-in-out_infinite]';
      case 'connecting':
        return 'bg-amber-400 animate-pulse';
      case 'connected':
        return 'bg-green-400 animate-[pulse_1.5s_ease-in-out_infinite]';
      case 'scanning':
        return 'bg-[#C5A059] animate-[ping_1s_ease-in-out_infinite]';
      default:
        return 'bg-stone-700';
    }
  };

  return (
    <div className="w-28 h-64 mx-auto relative">
      {/* Device Body - Pink/Rose Gold */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#E8B4A0] via-[#DDA68E] to-[#D49A82] rounded-[32px] shadow-xl">
        {/* Top camera/sensor hole with status light */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-5 h-7 bg-stone-900 rounded-full flex items-center justify-center">
          <div className={`w-2 h-2 rounded-full transition-all duration-300 ${getSensorLightColor()}`}></div>
        </div>
        
        {/* Main Display Screen - Black */}
        <div className="absolute top-14 left-3 right-3 bottom-8 bg-stone-900 rounded-2xl overflow-hidden flex items-center justify-center">
          {getScreenDisplay()}
        </div>
      </div>
    </div>
  );
}

// Product Search Modal Component
function ProductSearchModal({ isOpen, onClose, onSelect, products }) {
  const [searchQuery, setSearchQuery] = useState('');
  
  if (!isOpen) return null;

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl max-h-[85vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-stone-100 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h3 className="serif text-xl text-stone-900">Select Product</h3>
            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition">
              <XMarkIcon className="w-5 h-5 text-stone-400" />
            </button>
          </div>
          
          {/* Search Input */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30 focus:border-[#C5A059]"
            />
          </div>
        </div>
        
        {/* Product List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 min-h-0">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onSelect(product)}
              className="w-full flex items-center gap-4 p-3 bg-stone-50 hover:bg-stone-100 rounded-xl transition text-left border border-stone-100"
            >
              <div className="w-12 h-12 bg-white rounded-lg overflow-hidden flex-shrink-0 border border-stone-200">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-[#C5A059] tracking-wider uppercase">{product.brand}</p>
                <p className="text-sm font-medium text-stone-900 truncate">{product.name}</p>
                <p className="text-xs text-stone-400">{product.category}</p>
              </div>
            </button>
          ))}
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-8">
              <p className="text-stone-400 text-sm">No products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ScanPage() {
  const router = useRouter();
  const [status, setStatus] = useState('IDLE');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [connectionProgress, setConnectionProgress] = useState(0);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [addedToCabinet, setAddedToCabinet] = useState(false);

  // Handle connection animation
  useEffect(() => {
    if (status === 'CONNECTING') {
      const interval = setInterval(() => {
        setConnectionProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStatus('CONNECTED');
            return 100;
          }
          return prev + 4;
        });
      }, 80);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleConnect = () => {
    setConnectionProgress(0);
    setStatus('CONNECTING');
  };

  const handleStartScan = () => {
    setStatus('SCANNING');
    // Longer timer - 5 seconds
    setTimeout(() => { setStatus('ANALYZING'); }, 5000);
  };

  const confirmProduct = (product) => {
    setSelectedProduct(product);
    setShowProductSearch(false);
    setStatus('RESULT');
  };

  const handleSelectAnotherProduct = () => {
    setShowProductSearch(true);
  };

  const resetScan = () => {
    setStatus('CONNECTED');
    setSelectedProduct(null);
    setAddedToCabinet(false);
  };

  const handleAddToCabinet = () => {
    if (selectedProduct) {
      addToCabinet(selectedProduct);
      setAddedToCabinet(true);
      // Navigate to shelf after a brief delay
      setTimeout(() => {
        router.push('/shelf');
      }, 800);
    }
  };

  // --- VIEW: IDLE (Connect Device) ---
  if (status === 'IDLE') {
    return (
      <div className="h-[calc(100vh-7rem)] flex flex-col items-center justify-center gap-6 px-6 text-center bg-[#FDFBF7]">
        {/* Device Platform Card*/}
        <div className="relative flex flex-col items-center w-64 h-[320px]">
          <div className="absolute inset-0 bg-[#C5A059] rounded-[60px] blur-3xl opacity-10"></div>
          <div className="relative bg-white/80 backdrop-blur-2xl rounded-[60px] w-full h-full flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-stone-200">
            <LumaScanDevice state="idle" />
            <p className="mt-6 text-xs text-stone-400 font-medium tracking-[0.2em] uppercase text-center">LumaScan Pro</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="serif text-2xl text-stone-900 mb-2">Connect Device</h1>
          <p className="text-stone-500 font-light text-sm max-w-[260px] mx-auto leading-relaxed">
            Pair your LumaScan device to begin spectral analysis.
          </p>
        </div>

        <button 
          onClick={handleConnect}
          className="flex items-center gap-3 bg-[#1C1917] text-white px-10 py-3 text-sm tracking-widest uppercase hover:bg-stone-800 transition active:scale-95 rounded-lg shadow-lg"
        >
          <WifiIcon className="w-5 h-5" />
          Connect
        </button>
      </div>
    );
  }

  // --- VIEW: CONNECTING ---
  if (status === 'CONNECTING') {
    return (
      <div className="h-[calc(100vh-7rem)] flex flex-col items-center justify-center gap-8 px-6 text-center bg-[#FDFBF7]">
        <div className="relative flex flex-col items-center w-64 h-[320px]">
          <div className="absolute inset-0 bg-[#C5A059] rounded-[60px] blur-3xl opacity-10"></div>
          <div className="relative bg-white/80 backdrop-blur-2xl rounded-[60px] w-full h-full flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-stone-200">
            <LumaScanDevice state="connecting" />
            <p className="mt-6 text-xs text-[#C5A059] font-medium tracking-[0.2em] uppercase text-center">Connecting...</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="serif text-2xl text-stone-900 mb-6">Establishing Connection</h1>

          {/* Progress Bar */}
          <div className="w-64 h-2 bg-stone-200 rounded-full overflow-hidden mb-3">
            <div 
              className="h-full bg-gradient-to-r from-[#C5A059] to-[#D4B06A] transition-all duration-100 ease-out rounded-full"
              style={{ width: `${connectionProgress}%` }}
            ></div>
          </div>
          <p className="text-stone-400 text-sm font-medium">{connectionProgress}%</p>
        </div>
      </div>
    );
  }

  // --- VIEW: CONNECTED (Ready to Scan) ---
  if (status === 'CONNECTED') {
    return (
      <div className="h-[calc(100vh-7rem)] flex flex-col items-center justify-center gap-6 px-6 text-center bg-[#FDFBF7]">
        {/* Connected Device */}
        <div className="relative flex flex-col items-center w-64 h-[320px]">
          <div className="absolute inset-0 bg-green-500 rounded-[60px] blur-3xl opacity-5"></div>
          <div className="relative bg-white/80 backdrop-blur-2xl rounded-[60px] w-full h-full flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-stone-200">
            <LumaScanDevice state="connected" />
            <p className="mt-6 text-xs text-green-500 font-medium tracking-[0.2em] uppercase text-center">Connected</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="serif text-2xl text-stone-900 mb-2">Ready to Scan</h1>
          <p className="text-stone-500 font-light text-sm max-w-[260px] mx-auto leading-relaxed">
            Position the device near the product to analyze its composition.
          </p>
        </div>

        <button 
          onClick={handleStartScan}
          className="relative w-24 h-24 rounded-full border border-[#C5A059]/30 flex items-center justify-center bg-gradient-to-br from-white to-[#F5F5F4] shadow-2xl shadow-[#C5A059]/20 group transition-transform active:scale-95"
        >
          <div className="absolute inset-0 bg-[#C5A059] rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="relative text-stone-800 flex flex-col items-center">
            <SparklesIcon className="w-7 h-7 text-[#C5A059] mb-1 group-hover:rotate-12 transition-transform" />
            <span className="serif text-base italic">Scan</span>
          </div>
        </button>
      </div>
    );
  }

  // --- VIEW: SCANNING (Luxury "Breathing" Animation) ---
  if (status === 'SCANNING') {
    return (
      <div className="h-[calc(100vh-7rem)] flex flex-col items-center justify-center gap-6 bg-[#FDFBF7] text-[#FDFBF7]">
        {/* Device in scanning mode */}
        <div>
          <LumaScanDevice state="scanning" />
        </div>

        {/* The "Aurora" Effect */}
        {/* <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="absolute w-full h-full border border-stone-700 rounded-full animate-[spin_10s_linear_infinite] opacity-30"></div>
          <div className="absolute w-36 h-36 border border-[#C5A059] rounded-full animate-breathe opacity-50"></div>
          <div className="absolute w-24 h-24 border border-[#C5A059]/30 rounded-full animate-[breathe_3s_ease-in-out_infinite_0.5s] opacity-30"></div>
          <div className="w-3 h-3 bg-[#C5A059] rounded-full shadow-[0_0_30px_10px_rgba(197,160,89,0.5)]"></div>
        </div> */}
        
        <h2 className="serif text-2xl tracking-wide mb-3">Acquiring Spectra</h2>
        <p className="text-[#C5A059] text-xs font-bold tracking-[0.2em] uppercase animate-pulse">
          Calibrating Sensors...
        </p>

        {/* Progress dots */}
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-[#C5A059] animate-[pulse_1s_ease-in-out_infinite]"></div>
          <div className="w-2 h-2 rounded-full bg-[#C5A059] animate-[pulse_1s_ease-in-out_infinite_0.2s]"></div>
          <div className="w-2 h-2 rounded-full bg-[#C5A059] animate-[pulse_1s_ease-in-out_infinite_0.4s]"></div>
        </div>
      </div>
    );
  }

  // --- VIEW: ANALYZING (Match Detected Modal) ---
  if (status === 'ANALYZING') {
    const detectedProduct = PRODUCT_DATABASE[0]; // La Mer Essential Tonic
    
    return (
      <div className="h-[calc(100vh-7rem)] flex items-center justify-center p-6 bg-[#FDFBF7]">
        <div className="w-full bg-white p-6 rounded-2xl shadow-2xl border-t-4 border-[#C5A059]">
          <p className="text-xs text-[#C5A059] font-bold tracking-[0.2em] uppercase mb-6 text-center">Product Detected</p>
          
          {/* Product Image - Centered */}
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 bg-stone-50 rounded-2xl overflow-hidden border border-stone-100 shadow-sm">
              <Image 
                src="/products/lamer_essentialtonic.webp" 
                alt={detectedProduct.name}
                width={112}
                height={112}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h3 className="serif text-xl text-center text-stone-900 mb-2">{detectedProduct.name}</h3>
          <p className="text-center text-stone-500 text-sm mb-6 italic">{detectedProduct.brand}</p>
          
          <div className="space-y-3">
            <button 
              onClick={() => confirmProduct(detectedProduct)} 
              className="w-full bg-[#1C1917] text-white py-3 text-sm tracking-widest uppercase hover:bg-stone-800 transition rounded-lg shadow-lg"
            >
              Confirm Identity
            </button>
            <button 
              onClick={handleSelectAnotherProduct} 
              className="w-full text-stone-500 py-3 text-sm tracking-widest uppercase hover:text-stone-700 hover:bg-stone-50 transition border-2 border-stone-200 rounded-lg"
            >
              No, This Is Another Product
            </button>
          </div>
        </div>

        {/* Product Search Modal */}
        <ProductSearchModal 
          isOpen={showProductSearch}
          onClose={() => setShowProductSearch(false)}
          onSelect={confirmProduct}
          products={PRODUCT_DATABASE}
        />
      </div>
    );
  }

  // --- VIEW: RESULT ---
  if (status === 'RESULT' && selectedProduct) {
    const isAuth = selectedProduct.isAuthentic;
    
    return (
      <div className="h-[calc(100vh-7rem)] bg-[#FDFBF7] px-6 pt-4 pb-4 flex flex-col">
        {/* Header */}
        <div className="flex justify-end mb-2">
          <button onClick={resetScan} className="p-2 rounded-full hover:bg-stone-100 transition">
            <XMarkIcon className="w-5 h-5 text-stone-400" />
          </button>
        </div>

        {/* Authenticity Badge */}
        <div className="text-center mb-3">
          <span className={`inline-block px-3 py-1 text-xs font-bold tracking-[0.15em] uppercase rounded-full ${
            isAuth 
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
              : 'bg-red-50 text-red-500 border border-red-200'
          }`}>
            {isAuth ? '✓ Verified Authentic' : '⚠ Authenticity Warning'}
          </span>
        </div>

        {/* Score */}
        <div className="text-center mb-4">
          <h1 className="serif text-5xl text-stone-900 mb-1">{selectedProduct.matchScore}%</h1>
          <p className="text-stone-400 text-xs italic">Spectral Purity Match</p>
        </div>

        {/* Product Info Card */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-stone-100 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-stone-50 rounded-xl overflow-hidden flex-shrink-0 border border-stone-100">
              <Image 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[10px] font-bold text-stone-400 tracking-wider uppercase mb-1">{selectedProduct.brand}</p>
              <h2 className="serif text-base text-stone-900 leading-tight">{selectedProduct.name}</h2>
              <p className="text-xs text-stone-500 mt-0.5">{selectedProduct.category}</p>
            </div>
          </div>
        </div>

        {/* The Graph */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-stone-100 mb-3 flex-shrink-0">
          <p className="text-[10px] text-stone-400 font-bold uppercase mb-3 tracking-wider">Absorbance Analysis</p>
          <div className="h-32">
            <SpectralChart data={selectedProduct.spectralData} />
          </div>
          <div className="flex justify-center gap-6 mt-3 pt-3 border-t border-stone-100">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]"></div>
              <span className="text-xs text-stone-500">Reference</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-600"></div>
              <span className="text-xs text-stone-500">Your Scan</span>
            </div>
          </div>
        </div>

        {/* Add to Cabinet Button */}
        <button 
          onClick={handleAddToCabinet}
          disabled={addedToCabinet}
          className={`w-full py-3 text-sm tracking-widest uppercase transition rounded-lg ${
            addedToCabinet 
              ? 'bg-emerald-500 text-white' 
              : 'bg-[#1C1917] text-white hover:bg-stone-800'
          }`}
        >
          {addedToCabinet ? '✓ Added to Cabinet' : 'Add to Cabinet'}
        </button>
      </div>
    );
  }

  return null;
}
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowLeft } from 'lucide-react';

const Error404 = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-4">
      <div className="max-w-2xl text-center">
        <div className="relative inline-block">
          <h1 className="text-[150px] md:text-[200px] font-serif font-bold text-[#81998e] leading-none tracking-tighter opacity-20">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
             <MapPin className="w-20 h-20 text-bolt-green" />
          </div>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-8 mb-4">
          Looks like you're lost.
        </h2>
        
        <p className="text-gray-500 text-lg mb-10 max-w-md mx-auto">
          We can't seem to find the destination you're looking for. It might have been moved or no longer exists.
        </p>
        
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-bolt-green hover:bg-[#1f7c50] text-white px-8 py-4 rounded-xl font-bold shadow-lg transition-all duration-300"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Civilization
        </Link>
      </div>
    </div>
  );
};

export default Error404;

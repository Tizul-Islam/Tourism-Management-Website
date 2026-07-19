import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Fade } from 'react-awesome-reveal';
import { ArrowLeft, MapPin, DollarSign, Users, Clock, Sun, Calendar, User as UserIcon } from 'lucide-react';

const ViewDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [spot, setSpot] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSpotDetails = async () => {
      try {
        const response = await axios.get(`https://server-inky-mu-57.vercel.app/api/spots/${id}`);
        setSpot(response.data);
      } catch (error) {
        console.error('Error fetching spot details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSpotDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <span className="loading loading-spinner loading-lg text-bolt-green"></span>
      </div>
    );
  }

  if (!spot) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-white">
        <h2 className="text-3xl text-red-500 mb-4 font-serif">Spot not found!</h2>
        <Link to="/all-spots" className="bg-bolt-green text-white px-6 py-2 rounded-xl">Go Back</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Hero Header Section */}
      <div 
        className="w-full h-[60vh] min-h-[400px] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${spot.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end pb-12">
          <Fade direction="up" triggerOnce>
            <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
              <div className="inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-md text-white/90 text-[10px] font-bold px-3 py-1.5 rounded-full mb-4 border border-white/10">
                <MapPin className="w-3 h-3" />
                {spot.location}, {spot.country_Name || 'Bangladesh'}
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight">{spot.tourists_spot_name}</h1>
            </div>
          </Fade>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl mt-8">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 font-medium transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Dual Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Card: About this destination */}
          <div className="lg:col-span-2 bg-[#81998e] rounded-3xl p-8 md:p-12 shadow-sm border border-black/5 text-[#1e2924] flex flex-col">
            <h2 className="text-2xl font-serif font-bold mb-6">About this destination</h2>
            <p className="text-sm opacity-90 leading-relaxed mb-12 flex-grow whitespace-pre-wrap">
              {spot.short_description}
            </p>

            {/* 4 Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-[#70877c]">
              <div className="flex flex-col items-center text-center">
                <DollarSign className="w-6 h-6 text-bolt-green mb-2 opacity-80" />
                <span className="text-[10px] font-semibold opacity-70 uppercase tracking-wider mb-1">Average Cost</span>
                <span className="font-bold text-lg">${spot.average_cost}</span>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <Users className="w-6 h-6 text-bolt-green mb-2 opacity-80" />
                <span className="text-[10px] font-semibold opacity-70 uppercase tracking-wider mb-1">Visitors / Year</span>
                <span className="font-bold text-lg">{spot.totalVisitorsPerYear}</span>
              </div>

              <div className="flex flex-col items-center text-center">
                <Clock className="w-6 h-6 text-bolt-green mb-2 opacity-80" />
                <span className="text-[10px] font-semibold opacity-70 uppercase tracking-wider mb-1">Travel Time</span>
                <span className="font-bold text-lg">{spot.travel_time}</span>
              </div>

              <div className="flex flex-col items-center text-center">
                <Sun className="w-6 h-6 text-bolt-green mb-2 opacity-80" />
                <span className="text-[10px] font-semibold opacity-70 uppercase tracking-wider mb-1">Seasonality</span>
                <span className="font-bold text-lg text-center leading-tight">{spot.seasonality}</span>
              </div>
            </div>
          </div>

          {/* Right Card: Quick Facts */}
          <div className="bg-[#81998e] rounded-3xl p-8 shadow-sm border border-black/5 text-[#1e2924] flex flex-col h-full">
            <h3 className="text-xl font-serif font-bold mb-6 border-b border-[#70877c] pb-4">Quick Facts</h3>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bolt-green mt-0.5" />
                <span className="text-sm opacity-90">{spot.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-bolt-green mt-0.5" />
                <span className="text-sm opacity-90">Best: {spot.seasonality}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-bolt-green mt-0.5" />
                <span className="text-sm opacity-90">{spot.travel_time}</span>
              </li>
              <li className="flex items-start gap-3">
                <DollarSign className="w-4 h-4 text-bolt-green mt-0.5" />
                <span className="text-sm opacity-90 font-bold">${spot.average_cost}</span>
              </li>
            </ul>

            <div className="mt-auto pt-8 border-t border-[#70877c]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-bolt-green flex items-center justify-center text-white flex-shrink-0">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] opacity-70 leading-none mb-1 uppercase tracking-wider">Added by</p>
                  <p className="text-sm font-bold leading-tight">{spot.userName}</p>
                  <p className="text-xs opacity-70 truncate max-w-[200px]">{spot.userEmail}</p>
                </div>
              </div>
              <p className="text-[10px] opacity-60 mb-6">
                Listed on {new Date(spot.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              
              <Link to="/all-spots" className="w-full block text-center bg-bolt-green hover:bg-[#1f7c50] text-white font-bold text-sm py-3 rounded-xl transition-colors shadow-md">
                Explore More Spots
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewDetails;

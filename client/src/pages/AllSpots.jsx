import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { MapPin, Users, Clock, Sun, DollarSign, ArrowRight } from 'lucide-react';

const AllSpots = () => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSpots();
  }, [sortOrder]);

  const fetchSpots = async () => {
    setLoading(true);
    try {
      let url = 'https://server-inky-mu-57.vercel.app/api/spots';
      if (sortOrder) {
        url += `?sort=${sortOrder}`;
      }
      const response = await axios.get(url);
      setSpots(response.data);
    } catch (error) {
      console.error('Error fetching spots:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSpots = spots.filter((spot) =>
    spot.tourists_spot_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-bolt-green font-bold tracking-[0.2em] uppercase text-xs mb-3 block">DESTINATIONS</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">All Tourist Spots</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">Browse every destination in Bangladesh. Search by name or sort by average cost.</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 border-b border-gray-100 pb-6 max-w-6xl mx-auto">
          <input 
            type="text" 
            placeholder="Search spots by name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-96 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none bg-transparent" 
          />
          <div className="flex items-center gap-2">
            <span className="text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            </span>
            <select 
              className="text-sm font-medium text-gray-700 bg-transparent focus:outline-none cursor-pointer"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Default</option>
              <option value="asc">Cost: Low to High</option>
              <option value="desc">Cost: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mb-6 max-w-6xl mx-auto">
          <p className="text-xs text-gray-400">{filteredSpots.length} spots found</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="loading loading-spinner loading-lg text-bolt-green"></span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredSpots.map((spot) => (
              <div key={spot._id} className="rounded-3xl overflow-hidden bg-[#81998e] flex flex-col h-full shadow-lg border border-black/5">
                
                {/* Image Section */}
                <div className="relative h-[200px] w-full p-2">
                  <div className="w-full h-full rounded-t-[20px] rounded-b-md overflow-hidden relative">
                    <img src={spot.image} alt={spot.tourists_spot_name} className="object-cover w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">
                    ${spot.average_cost}
                  </div>
                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-medium px-2 py-1 rounded-md">
                    {spot.seasonality}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow text-[#1e2924]">
                  <h2 className="text-xl font-bold mb-1">{spot.tourists_spot_name}</h2>
                  <p className="flex items-center gap-1.5 text-xs font-medium opacity-80 mb-4">
                    <MapPin className="h-3 w-3" />
                    {spot.location}
                  </p>
                  
                  <p className="text-xs opacity-80 leading-relaxed mb-6 line-clamp-2">
                    {spot.short_description}
                  </p>
                  
                  {/* 2x2 Grid Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6 mt-auto">
                    <div className="flex items-center gap-2 text-xs font-medium opacity-90">
                      <Users className="w-3.5 h-3.5 text-bolt-green" /> {spot.totalVisitorsPerYear >= 1000 ? `${(spot.totalVisitorsPerYear/1000)}k` : spot.totalVisitorsPerYear}/yr
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium opacity-90">
                      <Clock className="w-3.5 h-3.5 text-bolt-green" /> {spot.travel_time}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium opacity-90">
                      <Sun className="w-3.5 h-3.5 text-bolt-green" /> {spot.seasonality}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium opacity-90">
                      <DollarSign className="w-3.5 h-3.5 text-bolt-green" /> ${spot.average_cost}
                    </div>
                  </div>

                  <Link to={`/spot/${spot._id}`} className="w-full bg-bolt-green hover:bg-[#1f7c50] text-white text-xs font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md">
                    View Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!loading && filteredSpots.length === 0 && (
          <div className="text-center text-gray-500 mt-12 py-12">
            No tourist spots found matching your search.
          </div>
        )}

      </div>
    </div>
  );
};

export default AllSpots;

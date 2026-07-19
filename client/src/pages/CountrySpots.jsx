import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Users, Clock, Sun, DollarSign, ArrowRight } from 'lucide-react';

const CountrySpots = () => {
  const { country_name } = useParams();
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSpots = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`https://server-inky-mu-57.vercel.app/api/spots/country/${country_name}`);
        setSpots(response.data);
      } catch (error) {
        console.error('Error fetching spots by country:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSpots();
  }, [country_name]);

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-bolt-green font-bold tracking-[0.2em] uppercase text-xs mb-3 block">REGION</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">{country_name}</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">Explore all the breathtaking tourist destinations in this region.</p>
        </div>

        <div className="mb-6 max-w-6xl mx-auto flex justify-between items-center">
          <p className="text-xs text-gray-400">{spots.length} spots found in {country_name}</p>
          <Link to="/" className="text-sm text-bolt-green font-medium hover:underline">Back to Regions</Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="loading loading-spinner loading-lg text-bolt-green"></span>
          </div>
        ) : spots.length === 0 ? (
           <div className="text-center text-gray-500 mt-12 py-12 bg-gray-50 rounded-3xl">
            No tourist spots found in this region yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {spots.map((spot) => (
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
      </div>
    </div>
  );
};

export default CountrySpots;

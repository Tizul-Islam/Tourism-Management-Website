import React, { useEffect, useState } from 'react';
import { Fade } from 'react-awesome-reveal';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Clock, Calendar, Users, ArrowRight } from 'lucide-react';

const TouristsSpotsSection = () => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSpots = async () => {
      try {
        const response = await axios.get('https://server-inky-mu-57.vercel.app/api/spots');
        setSpots(response.data.slice(0, 6));
      } catch (error) {
        console.error('Error fetching spots:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSpots();
  }, []);

  return (
    <div className="py-32 bg-brand-bg relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 -left-64 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <Fade direction="up" triggerOnce>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-brand-accent font-semibold tracking-wider uppercase text-sm mb-3 block">Top Destinations</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">Popular Tourist Spots</h2>
            </div>
            <Link to="/all-spots" className="group flex items-center gap-2 text-brand-primary font-medium hover:text-brand-secondary transition-colors">
              Explore All <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Fade>

        {loading ? (
          <div className="flex justify-center items-center h-64">
             <span className="loading loading-spinner loading-lg text-brand-primary"></span>
          </div>
        ) : spots.length === 0 ? (
          <div className="text-center text-xl text-gray-500">No tourist spots added yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {spots.map((spot, index) => (
              <Fade direction="up" delay={index * 100} triggerOnce key={spot._id}>
                <div className="group bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full border border-gray-100">
                  <figure className="relative h-64 w-full overflow-hidden">
                    <img 
                      src={spot.image} 
                      alt={spot.tourists_spot_name} 
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-accent" /> {spot.country_Name}
                    </div>
                    <div className="absolute top-4 right-4 bg-brand-primary text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                      ${spot.average_cost}
                    </div>
                  </figure>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-brand-primary transition-colors">{spot.tourists_spot_name}</h2>
                    <p className="text-gray-500 mb-6 flex items-center gap-1.5 text-sm">
                      <MapPin className="h-4 w-4 text-brand-secondary" />
                      {spot.location}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8 pt-6 border-t border-gray-100 mt-auto">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-brand-primary" /> {spot.travel_time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-brand-primary" /> {spot.seasonality}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 col-span-2">
                        <Users className="w-4 h-4 text-brand-primary" /> {spot.totalVisitorsPerYear.toLocaleString()} visitors/year
                      </div>
                    </div>

                    <Link to={`/spot/${spot._id}`} className="btn bg-brand-primary/10 hover:bg-brand-primary text-brand-primary hover:text-white border-none w-full rounded-full transition-all duration-300">
                      View Details
                    </Link>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TouristsSpotsSection;

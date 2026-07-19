import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Clock, Calendar, Users } from 'lucide-react';

const CountryDetails = () => {
  const { name } = useParams();
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSpotsByCountry = async () => {
      try {
        const response = await axios.get(`https://server-inky-mu-57.vercel.app/api/countries/${name}/spots`);
        setSpots(response.data);
      } catch (error) {
        console.error('Error fetching country spots:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSpotsByCountry();
  }, [name]);

  return (
    <div className="py-16 bg-gray-50 min-h-[calc(100vh-80px)]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-bolt-green font-semibold tracking-wider uppercase text-sm mb-3 block">Region</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Tourist Spots in {name}</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Explore all the amazing destinations located in this beautiful division.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="loading loading-spinner loading-lg text-bolt-green"></span>
          </div>
        ) : spots.length === 0 ? (
          <div className="bg-white rounded-[24px] p-16 text-center border border-gray-100 shadow-sm max-w-3xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-800 mb-4">No Spots Found</h3>
            <p className="text-gray-500">There are currently no tourist spots listed for {name}.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {spots.map((spot) => (
              <div key={spot._id} className="group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full border border-gray-100">
                <figure className="relative h-64 w-full overflow-hidden">
                  <img src={spot.image} alt={spot.tourists_spot_name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 bg-bolt-green text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                    ${spot.average_cost}
                  </div>
                </figure>
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-bolt-green transition-colors">{spot.tourists_spot_name}</h2>
                  <p className="text-gray-500 mb-6 flex items-center gap-1.5 text-sm">
                    <MapPin className="h-4 w-4 text-bolt-green" />
                    {spot.location}, {spot.country_Name}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    <div className="bg-gray-50 text-gray-600 text-xs px-3 py-2 rounded-lg font-medium">{spot.seasonality}</div>
                  </div>

                  <div className="mt-auto">
                    <Link to={`/spot/${spot._id}`} className="block text-center bg-bolt-green/10 hover:bg-bolt-green text-bolt-green hover:text-white w-full py-3 rounded-xl transition-all duration-300 font-bold text-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CountryDetails;

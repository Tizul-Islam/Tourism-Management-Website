import React, { useEffect, useState } from 'react';
import { Fade } from 'react-awesome-reveal';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CountriesSection = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get('https://server-inky-mu-57.vercel.app/api/countries');
        setCountries(response.data);
      } catch (error) {
        console.error('Error fetching countries:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  return (
    <div className="py-24 bg-white relative">
      <div className="container mx-auto px-4 lg:px-8">
        <Fade direction="up" triggerOnce>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-bolt-green font-semibold tracking-wider uppercase text-xs mb-3 block">Explore by Region</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Divisions of Bangladesh</h2>
            <p className="text-gray-500 text-sm md:text-base">Immerse yourself in the rich culture, breathtaking landscapes, and warm hospitality of every corner of Bangladesh.</p>
          </div>
        </Fade>

        {loading ? (
          <div className="flex justify-center items-center h-64">
             <span className="loading loading-spinner loading-lg text-bolt-green"></span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country, index) => (
              <Fade direction="up" delay={index * 100} triggerOnce key={country._id || index}>
                <Link to={`/country/${country.country_Name}`} className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl block h-72 border border-gray-100 transition-all duration-300">
                  <div className="absolute inset-0 bg-gray-900">
                    <img 
                      src={country.image} 
                      alt={country.country_Name} 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 ease-in-out"
                    />
                  </div>
                  <div className="relative h-full flex flex-col justify-end p-8">
                    <h3 className="text-3xl font-serif font-bold text-white mb-2">{country.country_Name}</h3>
                    <p className="text-sm text-white/90 font-light">{country.short_description}</p>
                  </div>
                </Link>
              </Fade>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CountriesSection;

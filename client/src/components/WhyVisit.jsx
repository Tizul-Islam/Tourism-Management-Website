import React from 'react';
import { Fade } from 'react-awesome-reveal';
import { Palmtree, Map, Leaf, Coffee, Smile, Wallet } from 'lucide-react';

const WhyVisit = () => {
  const reasons = [
    {
      icon: <Palmtree className="w-8 h-8 text-brand-primary" />,
      title: "World's Longest Beach",
      description: "Walk along 120km of uninterrupted sandy beach in Cox's Bazar, feeling the ocean breeze."
    },
    {
      icon: <Leaf className="w-8 h-8 text-brand-secondary" />,
      title: "The Sundarbans",
      description: "Explore the largest mangrove forest, a UNESCO World Heritage site and home to the Royal Bengal Tiger."
    },
    {
      icon: <Map className="w-8 h-8 text-brand-accent" />,
      title: "Chittagong Hill Tracts",
      description: "Trek through lush green hills, discover hidden waterfalls, and experience indigenous cultures."
    },
    {
      icon: <Coffee className="w-8 h-8 text-orange-500" />,
      title: "Rich Wildlife",
      description: "From spotted deer to exotic birds, Bangladesh is a paradise for wildlife photographers."
    },
    {
      icon: <Smile className="w-8 h-8 text-rose-500" />,
      title: "Warm Hospitality",
      description: "Experience the world-renowned friendliness and welcoming nature of the Bangladeshi people."
    },
    {
      icon: <Wallet className="w-8 h-8 text-blue-500" />,
      title: "Affordable Travel",
      description: "Enjoy premium experiences, delicious food, and comfortable stays without breaking the bank."
    }
  ];

  return (
    <div className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <Fade direction="up" triggerOnce>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-brand-primary font-semibold tracking-wider uppercase text-sm mb-3 block">Discover The Unseen</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Why Visit Bangladesh</h2>
            <p className="text-lg text-gray-500">A land of rivers, vibrant colors, and unforgettable adventures waiting to be explored.</p>
          </div>
        </Fade>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <Fade direction="up" delay={index * 100} triggerOnce key={index}>
              <div className="bg-white p-8 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 border border-gray-100 group">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">{reason.title}</h3>
                <p className="text-gray-500 leading-relaxed">{reason.description}</p>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyVisit;

import React from 'react';
import { Fade } from 'react-awesome-reveal';
import { Sun, Briefcase, ShieldCheck, Banknote, Heart, Plane } from 'lucide-react';

const TravelTips = () => {
  const tips = [
    {
      icon: <Sun className="w-6 h-6 text-brand-primary" />,
      title: "Best Time to Visit",
      description: "October to March offers the most pleasant weather with cool breezes and sunny skies."
    },
    {
      icon: <Briefcase className="w-6 h-6 text-brand-secondary" />,
      title: "Pack Light",
      description: "Cotton clothes are recommended. Don't forget an umbrella for sudden showers during monsoon."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-accent" />,
      title: "Stay Safe",
      description: "Bangladesh is generally safe. Just practice standard precautions as you would in any crowded city."
    },
    {
      icon: <Banknote className="w-6 h-6 text-emerald-600" />,
      title: "Carry Cash",
      description: "While cards are accepted in cities, carry Bangladeshi Taka (BDT) for local markets and rural areas."
    },
    {
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      title: "Respect Culture",
      description: "Dress modestly, especially when visiting religious sites, to respect the local traditions."
    },
    {
      icon: <Plane className="w-6 h-6 text-blue-500" />,
      title: "Domestic Flights",
      description: "Use domestic airlines or air-conditioned buses to save time travelling between major districts."
    }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <Fade direction="up" triggerOnce>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-brand-secondary font-semibold tracking-wider uppercase text-sm mb-3 block">Travel Tips</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Before You Go</h2>
            <p className="text-lg text-gray-500">Essential information to make your journey smooth and memorable.</p>
          </div>
        </Fade>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <Fade direction="up" delay={index * 100} triggerOnce key={index}>
              <div className="flex gap-4 p-6 rounded-2xl bg-brand-bg/50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                  {tip.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{tip.description}</p>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TravelTips;

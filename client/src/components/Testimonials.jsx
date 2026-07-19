import React from 'react';
import { Fade } from 'react-awesome-reveal';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Mitchell",
      country: "United Kingdom",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop",
      text: "The Sundarbans tour was absolutely magical. I've travelled all over Asia, but the raw beauty of Bangladesh is unmatched. The hospitality made me feel right at home.",
      rating: 5
    },
    {
      name: "David Chen",
      country: "Singapore",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop",
      text: "Bandarban's misty mountains took my breath away. The local food is incredible, and the entire trip was so affordable compared to other destinations.",
      rating: 5
    },
    {
      name: "Emma Roberts",
      country: "Australia",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&h=256&auto=format&fit=crop",
      text: "Cox's Bazar is stunning. Walking miles on the beach at sunset is an experience I will never forget. Highly recommend this beautiful country to everyone.",
      rating: 5
    }
  ];

  return (
    <div className="py-24 bg-brand-bg relative">
      <div className="container mx-auto px-4 lg:px-8">
        <Fade direction="up" triggerOnce>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-brand-accent font-semibold tracking-wider uppercase text-sm mb-3 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Stories from Travelers</h2>
            <p className="text-lg text-gray-500">Hear what our international guests have to say about their journey through Bangladesh.</p>
          </div>
        </Fade>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Fade direction="up" delay={index * 100} triggerOnce key={index}>
              <div className="bg-white p-8 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative border border-gray-100">
                <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-100" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-brand-accent text-brand-accent" />
                  ))}
                </div>
                
                <p className="text-gray-600 mb-8 italic relative z-10 leading-relaxed">"{review.text}"</p>
                
                <div className="flex items-center gap-4">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <span className="text-sm text-gray-500">{review.country}</span>
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

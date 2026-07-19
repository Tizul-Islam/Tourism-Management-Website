import React from 'react';
import { Fade } from 'react-awesome-reveal';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <div className="py-24 bg-brand-bg relative px-4 lg:px-8">
      <Fade direction="up" triggerOnce>
        <div className="container mx-auto max-w-5xl rounded-[3rem] overflow-hidden relative shadow-2xl">
          
          {/* Animated Background Gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-accent opacity-90"></div>
          
          <div className="relative p-12 md:p-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
              <Mail className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Join Our Travel Newsletter</h2>
            <p className="text-white/80 text-lg max-w-2xl mb-10">Get exclusive offers, insider travel tips, and destination inspiration delivered straight to your inbox.</p>
            
            <div className="w-full max-w-xl relative flex items-center">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full h-16 pl-8 pr-40 rounded-full bg-white text-gray-800 placeholder:text-gray-400 outline-none shadow-lg focus:ring-4 focus:ring-white/20 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-gray-900 hover:bg-black text-white px-8 rounded-full font-medium transition-colors">
                Subscribe
              </button>
            </div>
            
            <p className="text-white/60 text-sm mt-6">We respect your privacy. No spam, ever.</p>
          </div>
        </div>
      </Fade>
    </div>
  );
};

export default Newsletter;

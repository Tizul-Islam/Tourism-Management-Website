import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Fade } from 'react-awesome-reveal';
import { Typewriter } from 'react-simple-typewriter';
import { Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Banner = () => {
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
      title: "Sundarbans",
      location: "Khulna, Bangladesh",
      description: "Explore the largest mangrove forest in the world, home to the majestic Royal Bengal Tiger and breathtaking biodiversity.",
    },
    {
      image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
      title: "Cox's Bazar",
      location: "Chittagong, Bangladesh",
      description: "Walk along the world's longest unbroken sea beach. Experience spectacular sunsets and vibrant coastal culture.",
    },
    {
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      title: "Bandarban",
      location: "Chittagong Hill Tracts",
      description: "Discover the roof of Bangladesh. Trek through lush green mountains, discover hidden waterfalls, and meet indigenous communities.",
    }
  ];

  return (
    <div className="relative h-screen w-full">
      <Swiper
        spaceBetween={0}
        effect={'fade'}
        navigation={true}
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return '<span class="' + className + ' bg-white"></span>';
          },
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="relative h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30"></div>
              
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                <Fade direction="up" cascade damping={0.1} triggerOnce>
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white/90 font-medium mb-6">
                    <MapPin className="w-4 h-4 text-brand-accent" />
                    <span className="tracking-wide uppercase text-xs">{slide.location}</span>
                  </div>
                  <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 drop-shadow-2xl">
                    <Typewriter
                      words={[slide.title, 'Beautiful Bangladesh', 'Unseen Beauty']}
                      loop={true}
                      cursor
                      cursorStyle='|'
                      typeSpeed={70}
                      deleteSpeed={50}
                      delaySpeed={2000}
                    />
                  </h1>
                  <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/all-spots" className="btn bg-brand-primary hover:bg-brand-primary/90 text-white border-none rounded-full px-10 h-14 text-lg shadow-[0_0_20px_rgba(15,118,110,0.4)]">
                      Explore Now
                    </Link>
                    <Link to="/all-spots" className="btn glass text-white hover:bg-white/20 border-white/40 rounded-full px-10 h-14 text-lg">
                      Discover Bangladesh
                    </Link>
                  </div>
                </Fade>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Animated Search Bar - Overlapping bottom edge */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-20">
        <Fade direction="up" delay={500} triggerOnce>
          <div className="bg-white p-4 rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full px-6 flex items-center gap-3 border-r border-gray-100">
              <MapPin className="text-gray-400 w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Location</span>
                <input type="text" placeholder="Where do you want to go?" className="bg-transparent border-none outline-none text-gray-800 placeholder:text-gray-400 w-full" />
              </div>
            </div>
            <div className="flex-1 w-full px-6 flex items-center gap-3">
              <Search className="text-gray-400 w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Type</span>
                <input type="text" placeholder="Beach, Mountain, Forest..." className="bg-transparent border-none outline-none text-gray-800 placeholder:text-gray-400 w-full" />
              </div>
            </div>
            <button className="btn bg-brand-secondary hover:bg-brand-secondary/90 text-white border-none rounded-full px-8 h-12 shadow-lg w-full md:w-auto mt-4 md:mt-0">
              Search
            </button>
          </div>
        </Fade>
      </div>
    </div>
  );
};

export default Banner;

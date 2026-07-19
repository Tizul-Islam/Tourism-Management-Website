import React from 'react';
import Banner from '../components/Banner';
import TouristsSpotsSection from '../components/TouristsSpotsSection';
import CountriesSection from '../components/CountriesSection';
import WhyVisit from '../components/WhyVisit';
import TravelTips from '../components/TravelTips';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Banner />
      <TouristsSpotsSection />
      <CountriesSection />
      <WhyVisit />
      <TravelTips />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;

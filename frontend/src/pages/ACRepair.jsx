import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';

const ACRepair = () => {
  return (
    <>
      <SEO 
        title="Top AC Repair & Service Near Me - 90 Mins | Orvigo"
        description="Need urgent AC repair? We offer same-day split & window AC service at doorstep. 30-day warranty, gas refill & verified experts. Get a free quote today!"
        canonical="/ac-repair"
      />
      <ServicePage 
        serviceKey="ac-repair"
        heroImage="https://images.pexels.com/photos/33958627/pexels-photo-33958627.jpeg"
        seoHeadings={{
          h1: "Expert AC Repair & Service at Home",
          h2Services: "Comprehensive Air Conditioner Services",
          h2Problems: "Common AC Problems We Solve",
          h2Brands: "Brands We Service"
        }}
      />
    </>
  );
};

export default ACRepair;
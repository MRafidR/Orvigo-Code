import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';
import AcRepairImage from '../media/Orvigo AC repair.webp'

const ACRepair = () => {
  return (
    <>
      <SEO 
        title="Top AC Repair & Service Near Me - 90 Mins | Orvigo"
        description="Need urgent AC repair? We offer same-day split & window AC service at doorstep. 30-day warranty, gas refill & verified experts. Get a free quote today!"
        canonical="/ac-repair-service"
      />
      <ServicePage 
        serviceKey="ac-repair"
        heroImage={AcRepairImage}
        seoHeadings={{
          h1: "Expert AC Repair & Service at Home",
          h2Problems: "Common AC Problems We Solve",
          h2Services: "Comprehensive Air Conditioner Services",
          h2Brands: "Brands We Service"
        }}
      />
    </>
  );
};

export default ACRepair;
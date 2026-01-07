import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';
import OtherAppliancesImage from '../media/Orvigo Technician.webp'

const OtherAppliances = () => {
  return (
    <>
      <SEO 
        title="Home Appliance Repair Service Near Me | Orvigo"
        description="Expert repair service for microwave, induction, chimney & all home appliances. Doorstep service with genuine parts. Same-day repair available. Book now!"
        canonical="/other-appliances"
      />
      <ServicePage 
        serviceKey="other-appliances"
        heroImage={OtherAppliancesImage}
        seoHeadings={{
          h1: "Professional Home Appliance Repair Services",
          h2Problems: "All Appliance Issues We Fix",
          h2Services: "Comprehensive Appliance Repair Solutions",
          h2Brands: "Appliance Brands We Service"
        }}
      />
    </>
  );
};

export default OtherAppliances;
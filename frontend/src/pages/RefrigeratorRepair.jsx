import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';
import RefrigeratorRepairImage from '../media/Orvigo Refrigerator Repair.webp'

const RefrigeratorRepair = () => {
  return (
    <>
      <SEO 
        title="Doorstep Fridge Repair Service Near Me | Orvigo"
        description="Trusted refrigerator repair near you. Expert technicians for single & double door fridges. Gas refilling & part replacement with warranty. Call today!"
        canonical="/refrigerator-repair-service"
      />
      <ServicePage 
        serviceKey="refrigerator-repair"
        heroImage={RefrigeratorRepairImage}
        seoHeadings={{
          h1: "Reliable Refrigerator Repair Service at Your Doorstep",
          h2Problems: "Major Refrigerator Issues We Fix",
          h2Services: "Fridge Repair Solutions for All Types",
          h2Brands: "Refrigerator Brands We Service"
        }}
      />
    </>
  );
};

export default RefrigeratorRepair;
import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';

const RefrigeratorRepair = () => {
  return (
    <>
      <SEO 
        title="Doorstep Fridge Repair Service Near Me | Orvigo"
        description="Trusted refrigerator repair near you. Expert technicians for single & double door fridges. Gas refilling & part replacement with warranty. Call today!"
        canonical="/refrigerator-repair"
      />
      <ServicePage 
        serviceKey="refrigerator-repair"
        heroImage="https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg"
        seoHeadings={{
          h1: "Reliable Refrigerator Repair Service at Your Doorstep",
          h2Services: "Fridge Repair Solutions for All Types",
          h2Problems: "Major Refrigerator Issues We Fix"
        }}
      />
    </>
  );
};

export default RefrigeratorRepair;
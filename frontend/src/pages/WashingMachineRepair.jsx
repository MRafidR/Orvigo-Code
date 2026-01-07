import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';

const WashingMachineRepair = () => {
  return (
    <>
      <SEO 
        title="Washing Machine Repair Service at Home | Orvigo"
        description="Reliable washing machine repair service for top load, front load & semi-automatic. Professional doorstep repair with 100% satisfaction. Book online!"
        canonical="/washing-machine-repair"
      />
      <ServicePage 
        serviceKey="washing-machine-repair"
        heroImage="https://images.pexels.com/photos/35149469/pexels-photo-35149469.jpeg"
        seoHeadings={{
          h1: "Complete Washing Machine Repair & Service",
          h2Services: "Our Washing Machine Service Expertise",
          h2Problems: "Expert Fixes for Common Problems"
        }}
      />
    </>
  );
};

export default WashingMachineRepair;
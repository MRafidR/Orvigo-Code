import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';
import WashingMachineRepairImage from '../media/Orvigo Washing Machine Repair.webp'

const WashingMachineRepair = () => {
  return (
    <>
      <SEO 
        title="Washing Machine Repair Service at Home | Orvigo"
        description="Reliable washing machine repair service for top load, front load & semi-automatic. Professional doorstep repair with 100% satisfaction. Book online!"
        canonical="/washing-machine-repair-service"
      />
      <ServicePage 
        serviceKey="washing-machine-repair"
        heroImage={WashingMachineRepairImage}
        seoHeadings={{
          h1: "Complete Washing Machine Repair & Service",
          h2Problems: "Expert Fixes for Common Problems",
          h2Services: "Our Washing Machine Service Expertise",
          h2Brands: "Washing Machine Brands We Service"
        }}
      />
    </>
  );
};

export default WashingMachineRepair;
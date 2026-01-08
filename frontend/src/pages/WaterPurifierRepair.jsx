import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';
import WaterPurifierRepairImage from '../media/Orvigo Water Purifier Repair.webp'

const WaterPurifierRepair = () => {
  return (
    <>
      <SEO 
        title="RO Water Purifier Repair Service Near Me | Orvigo"
        description="Best RO service and repair at your doorstep. We fix Kent, Aquaguard & all brands. Filter change, installation & maintenance at low cost. Call us!"
        canonical="/water-purifier-repair-service"
      />
      <ServicePage 
        serviceKey="water-purifier-repair"
        heroImage={WaterPurifierRepairImage}
        seoHeadings={{
          h1: "RO Water Purifier Repair Service Near Me | Orvigo",
          h2Problems: "We Service All Major RO Brands",
          h2Services: "Complete Water Purifier Solutions",
          h2Brands: "Water Purifier Brands We Service"
        }}
      />
    </>
  );
};

export default WaterPurifierRepair;
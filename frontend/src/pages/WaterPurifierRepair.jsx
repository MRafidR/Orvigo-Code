import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';

const WaterPurifierRepair = () => {
  return (
    <>
      <SEO 
        title="RO Water Purifier Repair Service Near Me | Orvigo"
        description="Best RO service and repair at your doorstep. We fix Kent, Aquaguard & all brands. Filter change, installation & maintenance at low cost. Call us!"
        canonical="/water-purifier-repair"
      />
      <ServicePage 
        serviceKey="water-purifier-repair"
        heroImage="https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg"
        seoHeadings={{
          h1: "RO Water Purifier Repair Service Near Me | Orvigo",
          h2Services: "Complete Water Purifier Solutions",
          h2Problems: "We Service All Major RO Brands"
        }}
      />
    </>
  );
};

export default WaterPurifierRepair;
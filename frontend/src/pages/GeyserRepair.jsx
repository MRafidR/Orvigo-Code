import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';
import GeyserRepairImage from '../media/Orvigo Geyser Repair.webp'

const GeyserRepair = () => {
  return (
    <>
      <SEO 
        title="Geyser Repair Service at Home - Low Cost | Orvigo"
        description="Facing water heating issues? Best geyser repair service for all brands. Instant fix, genuine spares & low inspection charges. Book a technician now."
        canonical="/geyser-repair-service"
      />
      <ServicePage 
        serviceKey="geyser-repair"
        heroImage={GeyserRepairImage}
        seoHeadings={{
          h1: "Quick & Safe Geyser Repair Service Near You",
          h2Problems: "Troubleshooting Common Geyser Issues",
          h2Services: "Types of Geysers We Repair",
          h2Brands: "Geyser Brands We Service"
        }}
      />
    </>
  );
};

export default GeyserRepair;
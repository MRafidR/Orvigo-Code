import React from 'react';
import ServicePage from '../components/ServicePage';
import SEO from '../components/SEO';

const GeyserRepair = () => {
  return (
    <>
      <SEO 
        title="Geyser Repair Service at Home - Low Cost | Orvigo"
        description="Facing water heating issues? Best geyser repair service for all brands. Instant fix, genuine spares & low inspection charges. Book a technician now."
        canonical="/geyser-repair"
      />
      <ServicePage 
        serviceKey="geyser-repair"
        heroImage="https://images.pexels.com/photos/8142983/pexels-photo-8142983.jpeg"
        seoHeadings={{
          h1: "Quick & Safe Geyser Repair Service Near You",
          h2Services: "Types of Geysers We Repair",
          h2Problems: "Troubleshooting Common Geyser Issues"
        }}
      />
    </>
  );
};

export default GeyserRepair;
import React from 'react';
import ServicePage from '../components/ServicePage';
import GeyerRepairImage from '../media/Orvigo Geyser Repair.webp';

const GeyserRepair = () => {
  return (
    <ServicePage 
      serviceKey="geyser-repair"
      heroImage={GeyerRepairImage}
    />
  );
};

export default GeyserRepair;
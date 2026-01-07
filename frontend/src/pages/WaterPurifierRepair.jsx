import React from 'react';
import ServicePage from '../components/ServicePage';
import WaterPurifierRepairImage from '../media/Orvigo Water Purifier Repair.webp'

const WaterPurifierRepair = () => {
  return (
    <ServicePage 
      serviceKey="water-purifier-repair"
      heroImage={WaterPurifierRepairImage}
    />
  );
};

export default WaterPurifierRepair;
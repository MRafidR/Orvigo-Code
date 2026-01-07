import React from 'react';
import ServicePage from '../components/ServicePage';
import RefrigeratorRepairImage from '../media/Orvigo Refrigerator Repair.webp'

const RefrigeratorRepair = () => {
  return (
    <ServicePage 
      serviceKey="refrigerator-repair"
      heroImage={RefrigeratorRepairImage}
    />
  );
};

export default RefrigeratorRepair;
import React from 'react';
import ServicePage from '../components/ServicePage';
import AcRepairImage from '../media/Orvigo AC repair.webp'

const ACRepair = () => {
  return (
    <ServicePage 
      serviceKey="ac-repair"
      heroImage={AcRepairImage}
    />
  );
};

export default ACRepair;
import React from 'react';
import ServicePage from '../components/ServicePage';
import WashingMachineRepairImage from '../media/Orvigo Washing Machine Repair.webp'

const WashingMachineRepair = () => {
  return (
    <ServicePage 
      serviceKey="washing-machine-repair"
      heroImage={WashingMachineRepairImage}
    />
  );
};

export default WashingMachineRepair;
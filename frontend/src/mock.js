// Mock data for Orvigo Home Services

export const contactInfo = {
  whatsapp: '+919697697989',
  email: 'orvigoblr@gmail.com',
  phone: '+919697697989'
};

export const services = [
  {
    id: 'ac-repair',
    title: 'AC Repair',
    icon: 'Wind',
    image: 'https://images.pexels.com/photos/33958627/pexels-photo-33958627.jpeg',
    description: 'Expert AC repair and maintenance services',
    path: '/ac-repair'
  },
  {
    id: 'geyser-repair',
    title: 'Geyser Repair',
    icon: 'Droplets',
    image: 'https://images.pexels.com/photos/8142983/pexels-photo-8142983.jpeg',
    description: 'Fast and reliable geyser repair solutions',
    path: '/geyser-repair'
  },
  {
    id: 'refrigerator-repair',
    title: 'Refrigerator Repair',
    icon: 'Refrigerator',
    image: 'https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg',
    description: 'Complete refrigerator repair services',
    path: '/refrigerator-repair'
  },
  {
    id: 'washing-machine-repair',
    title: 'Washing Machine Repair',
    icon: 'Shirt',
    image: 'https://images.pexels.com/photos/35149469/pexels-photo-35149469.jpeg',
    description: 'Professional washing machine repairs',
    path: '/washing-machine-repair'
  },
  {
    id: 'water-purifier-repair',
    title: 'Water Purifier Repair',
    icon: 'Filter',
    image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg',
    description: 'Water purifier service and maintenance',
    path: '/water-purifier-repair'
  },
  {
    id: 'other-appliances',
    title: 'Other Appliances',
    icon: 'Wrench',
    image: 'https://images.pexels.com/photos/4792478/pexels-photo-4792478.jpeg',
    description: 'All other home appliance repairs',
    path: '/other-appliances'
  }
];

export const whyChooseUs = [
  {
    icon: 'Clock',
    title: '30-Minute Arrival',
    description: 'Our technicians reach your doorstep within 30 minutes'
  },
  {
    icon: 'Shield',
    title: 'Verified Experts',
    description: 'All technicians are trained and background-verified'
  },
  {
    icon: 'IndianRupee',
    title: 'Transparent Pricing',
    description: 'No hidden charges, affordable and upfront pricing'
  },
  {
    icon: 'CalendarCheck',
    title: 'Same-Day Repairs',
    description: 'Most repairs completed on the same day'
  },
  {
    icon: 'MapPin',
    title: 'Bengaluru Local',
    description: 'Serving all areas of Bengaluru with local expertise'
  },
  {
    icon: 'Award',
    title: 'Service Warranty',
    description: 'All repairs come with service warranty'
  }
];

export const serviceAreas = [
  'Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout',
  'Jayanagar', 'Marathahalli', 'Electronic City', 'Bellandur',
  'Yelahanka', 'JP Nagar', 'BTM Layout', 'Sarjapur Road'
];

// Service-specific data
export const serviceDetails = {
  'ac-repair': {
    title: 'AC Repair in Bengaluru',
    subtitle: 'Technician in 30 Minutes',
    problems: [
      { icon: 'Thermometer', text: 'AC not cooling' },
      { icon: 'Droplets', text: 'Water leakage' },
      { icon: 'Power', text: 'AC not turning on' },
      { icon: 'Wind', text: 'Gas refill issues' },
      { icon: 'AlertCircle', text: 'Bad smell from AC' },
      { icon: 'Volume2', text: 'Noise problem' }
    ],
    brands: ['LG', 'Samsung', 'Daikin', 'Voltas', 'Hitachi', 'Blue Star', 'Carrier', 'Godrej', 'Whirlpool', 'Lloyd', 'O General', 'Panasonic']
  },
  'geyser-repair': {
    title: 'Geyser Repair in Bengaluru',
    subtitle: 'Fast & Reliable Service',
    problems: [
      { icon: 'Droplets', text: 'No hot water' },
      { icon: 'AlertCircle', text: 'Water leakage' },
      { icon: 'Power', text: 'Geyser not switching on' },
      { icon: 'Zap', text: 'Tripping power' },
      { icon: 'Flame', text: 'Heating element issue' },
      { icon: 'Thermometer', text: 'Temperature problem' }
    ]
  },
  'refrigerator-repair': {
    title: 'Refrigerator Repair in Bengaluru',
    subtitle: 'Expert Fridge Repairs',
    problems: [
      { icon: 'Thermometer', text: 'Not cooling' },
      { icon: 'Snowflake', text: 'Excess ice formation' },
      { icon: 'Droplets', text: 'Water leakage' },
      { icon: 'Settings', text: 'Compressor issue' },
      { icon: 'Volume2', text: 'Unusual noise' },
      { icon: 'AlertCircle', text: 'Door not closing' }
    ]
  },
  'washing-machine-repair': {
    title: 'Washing Machine Repair in Bengaluru',
    subtitle: 'Quick Washing Machine Fix',
    problems: [
      { icon: 'RotateCw', text: 'Not spinning' },
      { icon: 'Droplets', text: 'Water not draining' },
      { icon: 'Volume2', text: 'Excess vibration' },
      { icon: 'Lock', text: 'Door not opening' },
      { icon: 'AlertCircle', text: 'Error codes' },
      { icon: 'Power', text: 'Not starting' }
    ]
  },
  'water-purifier-repair': {
    title: 'Water Purifier Repair in Bengaluru',
    subtitle: 'RO & Water Filter Service',
    problems: [
      { icon: 'Droplets', text: 'No water output' },
      { icon: 'AlertCircle', text: 'Bad taste or smell' },
      { icon: 'Filter', text: 'Filter replacement' },
      { icon: 'Droplets', text: 'Leakage issue' },
      { icon: 'TrendingDown', text: 'Low water flow' },
      { icon: 'Power', text: 'Not working' }
    ]
  },
  'other-appliances': {
    title: 'Other Appliance Repair in Bengaluru',
    subtitle: 'All Home Appliance Repairs',
    problems: [
      { icon: 'Tv', text: 'Microwave repair' },
      { icon: 'Coffee', text: 'Induction cooktop' },
      { icon: 'Zap', text: 'Chimney repair' },
      { icon: 'Sparkles', text: 'Dishwasher repair' },
      { icon: 'Wind', text: 'Fan repair' },
      { icon: 'Lightbulb', text: 'Other appliances' }
    ]
  }
};

// Mock form submission
export const submitLeadForm = async (formData) => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  console.log('Form submitted (MOCK):', formData);
  
  // Format message for WhatsApp
  const whatsappMessage = encodeURIComponent(
    `🔧 New Service Request - Orvigo\n\n` +
    `Name: ${formData.name}\n` +
    `Phone: ${formData.phone}\n` +
    `Appliance: ${formData.appliance}\n` +
    `Problem: ${formData.problem || 'Not specified'}\n` +
    `Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\n\n` +
    `Please contact the customer immediately.`
  );
  
  // Open WhatsApp with pre-filled message (in real implementation)
  console.log('WhatsApp URL:', `https://wa.me/${contactInfo.whatsapp}?text=${whatsappMessage}`);
  
  // In production, this would also send email to orvigoblr@gmail.com
  console.log('Email would be sent to:', contactInfo.email);
  console.log('Email subject:', `New Service Request - ${formData.appliance} Repair`);
  console.log('Email body:', {
    name: formData.name,
    phone: formData.phone,
    appliance: formData.appliance,
    problem: formData.problem,
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  });
  
  // Send WhatsApp notification (mock - in production this would be done via backend)
  // Uncomment the line below to actually open WhatsApp during testing
  // window.open(`https://wa.me/${contactInfo.whatsapp}?text=${whatsappMessage}`, '_blank');
  
  return {
    success: true,
    message: 'Your request has been received! Our team will contact you shortly.'
  };
};
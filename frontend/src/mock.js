// Mock data for Orvigo Home Services
import AcRepairImage from './media/Orvigo AC repair.webp'
import GeyserRepair from './media/Orvigo Geyser Repair.webp';
import RefrigeratorRepair from './media/Orvigo Refrigerator Repair.webp';
import WashingMachineRepair from './media/Orvigo Washing Machine Repair.webp';
import WaterPurifierRepair from './media/Orvigo Water Purifier Repair.webp';



export const contactInfo = {
  whatsapp: '+916364645682',
  email: 'orvigoblr@gmail.com',
  phone: '+916364645682'
};

export const services = [
  {
    id: 'ac-repair',
    title: 'AC Repair',
    icon: 'Wind',
    image: `${AcRepairImage}`,
    description: 'Expert AC repair and maintenance services',
    path: '/ac-repair-service'
  },
  {
    id: 'geyser-repair',
    title: 'Geyser Repair',
    icon: 'Droplets',
    image: `${GeyserRepair}`,
    description: 'Fast and reliable geyser repair solutions',
    path: '/geyser-repair-service'
  },
  {
    id: 'refrigerator-repair',
    title: 'Refrigerator Repair',
    icon: 'Refrigerator',
    image: `${RefrigeratorRepair}`,
    description: 'Complete refrigerator repair services',
    path: '/refrigerator-repair-service'
  },
  {
    id: 'washing-machine-repair',
    title: 'Washing Machine Repair',
    icon: 'Shirt',
    image: `${WashingMachineRepair}`,
    description: 'Professional washing machine repairs',
    path: '/washing-machine-repair-service'
  },
  {
    id: 'water-purifier-repair',
    title: 'Water Purifier Repair',
    icon: 'Filter',
    image: `${WaterPurifierRepair}`,
    description: 'Water purifier service and maintenance',
    path: '/water-purifier-repair-service'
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
    ],
    brands: ['Bajaj', 'Racold', 'AO Smith', 'Havells', 'V-Guard', 'Crompton', 'Orient', 'Usha', 'Venus', 'Hindware']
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
    ],
    brands: ['LG', 'Samsung', 'Whirlpool', 'Godrej', 'Haier', 'Bosch', 'IFB', 'Panasonic', 'Hitachi', 'Voltas']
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
    ],
    brands: ['LG', 'Samsung', 'Whirlpool', 'Bosch', 'IFB', 'Godrej', 'Haier', 'Panasonic', 'Videocon', 'Onida']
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
    ],
    brands: ['Kent', 'Aquaguard', 'Pureit', 'Livpure', 'Blue Star', 'Havells', 'AO Smith', 'LG', 'Philips', 'Tata Swach']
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
    ],
    brands: ['Samsung', 'LG', 'IFB', 'Bosch', 'Whirlpool', 'Bajaj', 'Philips', 'Prestige', 'Pigeon', 'Havells']
  }
};

export const buildWhatsAppMessage = (formData) => {
  return encodeURIComponent(
    `🔧 New Service Request - Orvigo\n\n` +
    `Name: ${formData.name}\n` +
    `Phone: ${formData.phone}\n` +
    `Appliance: ${formData.appliance}\n` +
    `Problem: ${formData.problem || 'Not specified'}\n` +
    `Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\n\n` +
    `Please contact the customer immediately.`
  );
};


// Mock form submission
export const submitLeadForm = async (formData) => {
  // 🔹 Google Sheets Apps Script Webhook
  const SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyYJ978tUbIt2XM7Lk0FAAbribM6vGPwDRZ22N29RfIeQ-Z5kUfHnGDYjUIcD9VsuYG/exec";

  // ----------------------
  // 1. Simulate API delay (KEEPING EXISTING LOGIC)
  // ----------------------
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Form submitted (MOCK):', formData);

  // ----------------------
  // 2. Save to Google Sheet (NEW)
  // ----------------------
  try {
    const sheetRes = await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      body: JSON.stringify({
        name: formData.name,
        phone: formData.phone,
        appliance: formData.appliance,
        problem: formData.problem || "Not specified"
      })
    });

    const sheetResult = await sheetRes.json();

    if (!sheetResult.success) {
      console.error("Google Sheet error:", sheetResult);
    } else {
      console.log("Saved to Google Sheet successfully");
    }
  } catch (err) {
    console.error("Failed to save to Google Sheet:", err);
    // ❗ Intentionally NOT throwing — WhatsApp flow should still work
  }

  // ----------------------
  // 3. WhatsApp Message (KEEPING EXISTING LOGIC)
  // ----------------------
  const whatsappMessage = buildWhatsAppMessage(formData);

  const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}?text=${whatsappMessage}`;


  // Uncomment when you want auto-open
  window.open(whatsappUrl, '_blank');

  // ----------------------
  // 4. Email logs (KEEPING EXISTING LOGIC)
  // ----------------------
  console.log('Email would be sent to:', contactInfo.email);
  console.log('Email subject:', `New Service Request - ${formData.appliance} Repair`);
  console.log('Email body:', {
    name: formData.name,
    phone: formData.phone,
    appliance: formData.appliance,
    problem: formData.problem,
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  });

  // ----------------------
  // 5. Final response (UNCHANGED)
  // ----------------------
  return {
    success: true,
    message: 'Your request has been received! Our team will contact you shortly.'
  };
};

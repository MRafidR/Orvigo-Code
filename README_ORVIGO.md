# Orvigo Home Services Website

## Overview
Professional home appliance repair service website for Bengaluru with lead generation system.

**Domain:** orvigo.com  
**Contact:** +919697697989 | orvigoblr@gmail.com

---

## 🎯 Features

### Frontend (React)
- ✅ 8 Pages: Home + 6 Service Pages + Thank You Page
- ✅ Lead Form Modal with "Book Now" functionality
- ✅ Clickable problem cards that pre-fill forms
- ✅ Thank You page after form submission
- ✅ Mobile-first responsive design
- ✅ Sticky WhatsApp & Call buttons
- ✅ Clean green + purple branding

### Services Covered
1. AC Repair
2. Geyser Repair
3. Refrigerator Repair
4. Washing Machine Repair
5. Water Purifier Repair
6. Other Appliances

---

## 📁 Project Structure

```
/app
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LeadFormModal.jsx
│   │   │   ├── ServicePage.jsx
│   │   │   └── StickyButtons.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── ACRepair.jsx
│   │   │   ├── GeyserRepair.jsx
│   │   │   ├── RefrigeratorRepair.jsx
│   │   │   ├── WashingMachineRepair.jsx
│   │   │   ├── WaterPurifierRepair.jsx
│   │   │   ├── OtherAppliances.jsx
│   │   │   └── ThankYou.jsx
│   │   ├── mock.js        # Mock data & API functions
│   │   ├── App.js         # Main app with routing
│   │   ├── App.css        # Design system styles
│   │   └── index.css      # Global styles
│   ├── public/
│   ├── package.json
│   └── .env
│
├── backend/               # FastAPI backend (ready for integration)
│   ├── server.py
│   ├── requirements.txt
│   └── .env
│
└── contracts.md           # API integration plan
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and Yarn
- Python 3.8+
- MongoDB (for backend)

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
yarn install
```

3. **Set environment variables:**
Create `.env` file in frontend directory:
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

4. **Start development server:**
```bash
yarn start
```

Frontend will run at: `http://localhost:3000`

### Backend Setup (Optional - for full functionality)

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Set environment variables:**
Create `.env` file in backend directory:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=orvigo
WHATSAPP_API_KEY=<your_key>
EMAIL_SERVICE=<smtp_or_sendgrid>
NOTIFICATION_EMAIL=orvigoblr@gmail.com
```

4. **Start backend server:**
```bash
uvicorn server:app --host 0.0.0.0 --port 8001
```

Backend will run at: `http://localhost:8001`

---

## 🎨 Design System

### Colors
- **Brand Purple:** `#8B5CF6` (Orvigo primary)
- **Accent Green:** `#8FEC78` (CTAs)
- **Background:** `#FFFFFF` (Clean white)
- **Text Primary:** `rgb(0, 55, 32)`
- **Text Secondary:** `rgb(131, 146, 140)`

### Typography
- System fonts for performance
- Responsive font sizing with `clamp()`
- Clear hierarchy with 3 heading levels

### Components
- Pill-shaped buttons (border-radius: 9999px)
- Card-based layout with subtle shadows
- Glass-morphism effects for header
- Smooth hover transitions

---

## 📝 Lead Generation Flow

### Current Flow (Frontend Only - Mock)
1. User clicks "Book Now" button or problem card
2. Modal form opens with pre-filled data (if from problem card)
3. User fills: Name, Phone, Appliance Type, Problem
4. Submits form
5. Redirects to Thank You page showing:
   - Customer name and request summary
   - Contact options (WhatsApp & Call)
   - Expected response time (30 minutes)

### Form Data Handling (Mock)
Currently logs to console:
- WhatsApp formatted message
- Email data structure
- Ready for backend integration

---

## 🔗 Backend Integration Plan

See `/app/contracts.md` for detailed API integration plan including:

### POST /api/leads
Submit lead form and trigger notifications:
- Save to MongoDB
- Send WhatsApp notification to +919697697989
- Send Email to orvigoblr@gmail.com

### Required Integrations
1. **WhatsApp API** (Twilio or WhatsApp Business API)
2. **Email Service** (SMTP or SendGrid)
3. **MongoDB** connection

---

## 📱 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Main landing page with all services |
| `/ac-repair` | AC Repair | AC repair service details |
| `/geyser-repair` | Geyser Repair | Geyser repair service details |
| `/refrigerator-repair` | Refrigerator Repair | Refrigerator repair details |
| `/washing-machine-repair` | Washing Machine | Washing machine repair details |
| `/water-purifier-repair` | Water Purifier | Water purifier repair details |
| `/other-appliances` | Other Appliances | General appliance repairs |
| `/thank-you` | Thank You | Post-submission confirmation |

---

## 🎯 SEO Keywords

Each service page is optimized for:
- "[Service] Repair in Bengaluru"
- "30-Minute Home Appliance Repair"
- "Same-Day [Service] Fix Bengaluru"

---

## 📞 Contact Information

- **WhatsApp:** +919697697989
- **Email:** orvigoblr@gmail.com
- **Service Areas:** All areas of Bengaluru

---

## 🔧 Customization

### Update Contact Info
Edit `/frontend/src/mock.js`:
```javascript
export const contactInfo = {
  whatsapp: '+919697697989',
  email: 'orvigoblr@gmail.com',
  phone: '+919697697989'
};
```

### Add New Service
1. Add service to `mock.js`
2. Add service details to `serviceDetails` object
3. Create new page component
4. Add route to `App.js`

### Change Branding Colors
Edit `/frontend/src/App.css`:
```css
:root {
  --brand-purple: #8B5CF6;
  --accent-primary: #8FEC78;
}
```

---

## 🚀 Deployment

### Frontend Deployment
1. Build production bundle:
```bash
cd frontend
yarn build
```

2. Deploy `build/` folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting

### Backend Deployment
1. Deploy to:
   - Heroku
   - AWS EC2/ECS
   - Google Cloud Run
   - DigitalOcean

2. Update `REACT_APP_BACKEND_URL` in frontend `.env`

---

## 📄 License

Proprietary - Orvigo Home Services

---

## 🆘 Support

For technical support or customization requests, contact the development team.

---

**Built with ❤️ for Orvigo**
*Solutions You Can Trust*

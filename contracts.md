# Orvigo Home Services - API Contracts & Integration Plan

## Overview
This document outlines the API contracts, backend implementation plan, and frontend-backend integration for the Orvigo home services repair website.

## Current Mock Data (frontend/src/mock.js)
- **Contact Information**: WhatsApp, email, phone numbers
- **Services**: All 6 service categories with images, icons, descriptions
- **Service Details**: Problems and titles for each service page
- **Form Submission**: Mock submitLeadForm function

## Backend Implementation Plan

### 1. Database Models

#### Lead Model
```python
{
  "_id": ObjectId,
  "name": str,
  "phone": str,
  "appliance": str,
  "problem": str,
  "created_at": datetime,
  "status": str  # "new", "contacted", "completed"
}
```

### 2. API Endpoints

#### POST /api/leads
**Purpose**: Submit lead form and send notifications via WhatsApp & Email

**Request Body**:
```json
{
  "name": "Customer Name",
  "phone": "+91XXXXXXXXXX",
  "appliance": "AC",
  "problem": "AC not cooling"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Your request has been received! Our team will contact you shortly.",
  "lead_id": "ObjectId"
}
```

**Backend Actions**:
1. Validate input data
2. Save lead to MongoDB
3. Send WhatsApp notification to +919697697989
4. Send email notification to orvigoblr@gmail.com
5. Return success response

#### GET /api/leads
**Purpose**: Admin endpoint to retrieve all leads (for future use)

**Response**:
```json
{
  "leads": [
    {
      "id": "ObjectId",
      "name": "Customer Name",
      "phone": "+91XXXXXXXXXX",
      "appliance": "AC",
      "problem": "AC not cooling",
      "created_at": "2025-01-15T10:30:00Z",
      "status": "new"
    }
  ]
}
```

### 3. Third-Party Integrations

#### WhatsApp Integration
- Use WhatsApp Business API or Twilio WhatsApp API
- Send formatted message with lead details
- Message format:
  ```
  🔧 New Service Request - Orvigo
  
  Name: {name}
  Phone: {phone}
  Appliance: {appliance}
  Problem: {problem}
  Time: {timestamp}
  
  Please contact the customer immediately.
  ```

#### Email Integration
- Use SMTP or SendGrid
- Send HTML email with lead details
- Subject: "New Service Request - {appliance} Repair"
- Include all lead information in formatted email

### 4. Frontend Changes Required

#### Update submitLeadForm in mock.js
**Current (Mock)**:
```javascript
export const submitLeadForm = async (formData) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('Form submitted (MOCK):', formData);
  return { success: true, message: '...' };
};
```

**New (Backend Integration)**:
```javascript
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const submitLeadForm = async (formData) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/api/leads`, formData);
    return response.data;
  } catch (error) {
    console.error('Error submitting lead:', error);
    throw new Error('Failed to submit request. Please try again.');
  }
};
```

### 5. Environment Variables

#### Backend (.env)
```
MONGO_URL=<existing>
DB_NAME=<existing>
WHATSAPP_API_KEY=<required for WhatsApp integration>
WHATSAPP_PHONE_NUMBER=+919697697989
EMAIL_SERVICE=<smtp or sendgrid>
SMTP_HOST=<if using SMTP>
SMTP_PORT=<if using SMTP>
SMTP_USERNAME=<if using SMTP>
SMTP_PASSWORD=<if using SMTP>
SENDGRID_API_KEY=<if using SendGrid>
NOTIFICATION_EMAIL=orvigoblr@gmail.com
```

## Integration Steps

1. **Backend Development**:
   - Create Lead model in backend
   - Implement POST /api/leads endpoint
   - Integrate WhatsApp API
   - Integrate Email service
   - Add error handling and validation

2. **Frontend Integration**:
   - Update submitLeadForm function in mock.js
   - Remove mock setTimeout
   - Add proper error handling in LeadForm component
   - Test form submission flow

3. **Testing**:
   - Test form validation
   - Test successful lead submission
   - Verify WhatsApp notifications
   - Verify Email notifications
   - Test error scenarios

## Notes
- Current frontend is fully functional with mock data
- All UI components are complete and working
- Backend integration is the next step
- WhatsApp and Email APIs require external service credentials

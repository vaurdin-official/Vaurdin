# SMTP Email Setup Guide for Vaurdin Contact Form

## Overview
Your contact form is now integrated with Gmail SMTP to automatically send:
1. **Admin Notification Email** - You receive contact details when someone submits the form
2. **User Confirmation Email** - They receive a thank you message

## Setup Steps

### Step 1: Generate Gmail App Password

Since Gmail doesn't allow direct password usage for third-party apps, you need to generate an **App Password**:

1. Go to [Google Account Security Settings](https://myaccount.google.com/security)
2. Enable **2-Factor Authentication** if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select:
   - App: **Mail**
   - Device: **Windows/Mac/Linux**
5. Google will generate a 16-character app password
6. Copy this password (you'll use it in the next step)

### Step 2: Create .env.local File

In your project root directory, create a `.env.local` file with the following content:

```env
# Gmail SMTP Configuration
GMAIL_USER=vaurdin@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx

# Admin email address where contact form submissions will be sent
ADMIN_EMAIL=vaurdin@gmail.com
```

**Replace** `xxxx xxxx xxxx xxxx` with your 16-character app password from Step 1.

### Step 3: Install Dependencies

Install the `nodemailer` package:

```bash
npm install nodemailer
npm install --save-dev @types/nodemailer
```

### Step 4: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Go to `http://localhost:3000/contact`

3. Fill out the contact form and submit

4. Check:
   - Your email (vaurdin@gmail.com) for the admin notification
   - The submitter's email for the confirmation message

## What's Been Set Up

### Files Created/Modified:

1. **`app/api/contact/route.ts`** - API endpoint that handles:
   - Form validation
   - Sending admin notification email
   - Sending user confirmation email
   - Error handling

2. **`components/contact/ContactForm.tsx`** - Updated to:
   - Capture form data with proper field names
   - Send data to the `/api/contact` endpoint
   - Display success/error messages
   - Show loading state while sending

3. **`.env.local.example`** - Template file for environment variables

4. **`app/contact/page.tsx`** - Updated with:
   - Your real email: `vaurdin@gmail.com`
   - Your phone: `+91 8796091105`
   - Social media links (Instagram, GitHub, Facebook)
   - Embedded Google Maps for your location

5. **`components/layout/Footer.tsx`** - Updated social media links

## Email Templates

The system uses two email templates:

### Admin Notification Email
Contains:
- Visitor's full details
- Company name
- Service interested in
- Their message
- Reply-to link to their email

### User Confirmation Email
Contains:
- Personalized thank you message
- What to expect next
- Contact information
- Business hours

## Troubleshooting

### Emails not sending?

1. **Check environment variables:**
   - Make sure `.env.local` is in your project root
   - Verify `GMAIL_USER` and `GMAIL_APP_PASSWORD` are correct
   - No spaces at the beginning/end of values

2. **Check Gmail App Password:**
   - The password should be 16 characters (with spaces)
   - Make sure 2FA is enabled in your Google Account
   - Generate a new one if unsure

3. **Check server logs:**
   - Look at console output when you submit the form
   - Error messages will help identify the issue

4. **Test with curl:**
   ```bash
   curl -X POST http://localhost:3000/api/contact \
     -H "Content-Type: application/json" \
     -d '{
       "firstName":"Test",
       "lastName":"User",
       "email":"test@example.com",
       "company":"Test Company",
       "service":"Website Development",
       "message":"This is a test message"
     }'
   ```

## Production Deployment

When deploying to production (Vercel, etc.):

1. Add environment variables in your hosting platform's dashboard
2. Add `GMAIL_USER` and `GMAIL_APP_PASSWORD` to your deployment secrets
3. The API will automatically work with the production domain

## Security Notes

- Never commit `.env.local` to version control
- The `.env.local` file is already in `.gitignore`
- App passwords are more secure than regular passwords
- Never share your app password

## Rate Limiting

Consider adding rate limiting in the future to prevent form abuse:
```typescript
// This would be added to the API route if needed
const rateLimit = new Map();
```

For now, the form will handle basic validation and error cases.

## Future Enhancements

You can extend this by:
- Adding file upload support (resumes, projects)
- Implementing honeypot field for spam prevention
- Adding email templates for different service types
- Setting up email scheduling/queue system
- Adding form submission database logging

---

**Need help?** If something isn't working, check the browser console and server logs for detailed error messages.

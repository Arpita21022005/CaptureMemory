# **App Name**: CaptureMemory

## Core Features:

- Secure Authentication & Authorization: Enable robust user registration, login, and logout functionalities with role-based access for Customer, Photographer, and Admin panels on the web dashboards. This integrates with the JWT-based backend system.
- Photographer Discovery & Profile Viewing: Customers can search for photographers using various criteria (location, category, price range, ratings), view comprehensive photographer profiles, explore portfolio galleries, and examine service packages. An AI-powered recommendation tool will suggest relevant photographers.
- Booking Initiation & Management: Customers can initiate booking requests by selecting a photographer, package, and available date/time slot. Photographers can manage their availability calendar and respond to incoming booking requests by accepting or rejecting them, with Razorpay integration for initial booking payment.
- Portfolio & Service Management: Photographers gain a dedicated panel to create and update their public profiles, upload and curate their portfolio images and videos via AWS S3 or Firebase Storage integration, and meticulously define their service packages and pricing structure.
- Real-time Customer-Photographer Chat: Implement a seamless, real-time messaging system using Socket.io to facilitate direct communication between customers and photographers regarding their booked sessions, supporting inquiries and coordination.
- Admin Operations Dashboard: A comprehensive web-based administrative interface providing tools for approving new photographer registrations, managing all users and photographers, overseeing booking statuses, and configuring system-wide settings like commission percentages.
- Customer Reviews & Photographer Ratings: Customers can easily submit text-based reviews and assign star ratings to photographers after the completion of a service, enhancing community trust and informing future customer decisions. These are displayed prominently on photographer profiles.

## Style Guidelines:

- Color Anchor: Professionalism, Visual Storytelling, Trust. The scheme is dark, chosen to make photographic content visually prominent and convey a premium feel. All colors derived analogously from a central blue tone.
- Primary Color: #6C98CC. A sophisticated, calming medium blue (HSL: 220, 50%, 60%) that suggests trust and clarity. It's used for interactive elements, highlights, and primary text, ensuring visibility against the dark background.
- Background Color: #1F262F. A deep, desaturated blue-grey (HSL: 220, 20%, 15%), serving as the main background. This dark canvas provides a modern, immersive experience, allowing photographer portfolios to truly stand out.
- Accent Color: #A378ED. A gentle, yet engaging lavender-purple (HSL: 250, 70%, 65%). This analogous accent is used sparingly to draw attention to key calls-to-action, active states, or subtle decorative elements, adding a creative touch without overwhelming.
- Headline Font: 'Space Grotesk' (sans-serif) is chosen for a modern, slightly technical yet artistic header. Its distinct character provides a fresh feel to section titles and key messages.
- Body Font: 'Inter' (sans-serif) is selected for optimal readability across all informational content, user inputs, and longer text blocks such as descriptions and chat messages. It offers a clean and neutral aesthetic.
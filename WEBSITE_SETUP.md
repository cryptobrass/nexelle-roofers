# Nexelle Roofers — first-version handover

## Working now
- All content pages, mobile navigation, five roofing services, service-specific quote links.
- Generated demonstration gallery, filters, lightbox, keyboard/touch comparison slider.
- Validated quote form and complete guided enquiry assistant, including back/edit, optional phone for email-only chatbot follow-up and preserved answers while navigating or reopening.
- Both enquiry sources save to private `roofing_leads` storage with timestamp and source. No public lead browsing. Shared server validation, honeypot, minimum fill time, five enquiries per email per hour, and unique submission IDs.
- Chatbot uses Radix Dialog for keyboard containment, Escape close and focus restoration; questions and loading states have polite screen-reader announcements. No AI API required.

## Owner actions before launch
1. Open Cloud → Emails and set up an owned sender domain. Follow the exact DNS records shown there and wait for verification.
2. After sender-domain setup, ask Lovable to connect roofing lead notifications to info@nexelle.example.invalid using built-in app emails. No external email provider secret is needed. The template and trigger still need wiring and a real notification test; they are not operational now.
3. Until notifications are connected, view saved enquiries in Cloud → Database → roofing_leads. The website honestly states that email notifications are not enabled.
4. The displayed phone and WhatsApp number are fictional placeholders and are not contactable.
5. Supply actual project photos, genuine testimonials, licence details, insurance details, written workmanship-guarantee scope, duration, exclusions and conditions. Existing spaces do not assert unverified claims. Review privacy and terms before launch.
6. Publish when these business and email details are ready. Nothing has been published automatically.

## End-to-end testing
1. Visit Services, choose a service enquiry and confirm it is selected on Contact.
2. Submit an empty or invalid form and check validation. Then fill name, valid email, phone, property location and description; submit after at least two seconds.
3. Confirm the successful receipt in the page and the corresponding website-form row in Cloud. Email notification status is currently not_configured.
4. Open the assistant; choose Request a Free Quote, provide name/email/service, choose Email with blank phone, supply suburb, optionally add notes, review and edit, then submit.
5. Confirm the assistant receipt and chatbot-source row in Cloud. Test Phone/WhatsApp with a valid phone as well; blank phones cannot advance for those choices.
6. On a phone, open navigation, filter projects, move the comparison slider and open/close a gallery image. Check the quote fields and chatbot submission control remain usable.
7. Using a keyboard, open the assistant, use Tab and Shift+Tab, navigate/edit questions, then press Escape. Focus returns to its launcher. With a screen reader, questions, typing, submission and result/error states are announced.
8. After email wiring, replace the fictional email placeholder with a real recipient, then repeat both submission flows with clear test notes. Confirm the lead is saved, email status is accurate, and the recipient actually receives the notification before describing emails as active.

## Verification performed
Eight validation/routing tests passed. Browser tests confirmed slider keyboard movement, gallery filtering and lightbox, correct service selection, successful form and email-only chatbot leads, focus restoration, no broken images, no phone-width overflow, and no browser runtime errors. Test rows are clearly marked Verification Test and can be removed by the owner.
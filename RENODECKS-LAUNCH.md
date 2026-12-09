# RenoDecks photo and launch guide

## Replace placeholder photography
Upload approved real photographs to public/images/approved/ and edit only src/data/siteMedia.ts.
Example: hero: {src:'/images/approved/hero.webp', label:'Approved outdoor living installation',width:2400,height:1200,position:'center'}
Use landscape WebP or JPEG, export at the listed dimensions, aim for 350–700 KB for hero and 100–250 KB per card, preserve subject in the centre for mobile cropping.
- Hero: 2400 × 1200 (2:1), keep focal subject toward right for desktop, centre for mobile.
- Philosophy: 1600 × 1000.
- Six expertise photos: 1200 × 900 each (4:3).
- Residential, commercial, hospitality portfolio: 1200 × 900 each. Replace placeholder captions with approved details in ProjectCards, in src/CleanApp.tsx.
- Materials: 1200 × 800 each (3:2).
- Catalogue: existing local product photos remain. Missing photo fallback displays its name.

## Enable quote delivery
In Vercel project Settings > Environment Variables, configure RESEND_API_KEY and QUOTE_FROM (a verified sending email/domain controlled by the business). Redeploy. The server uses info@reno-decks.com as recipient and sets Reply-To to the customer's email. The form reports success only if the mail provider accepts the request. Until configured, the form displays an honest error; email and WhatsApp links remain available. Verify actual receipt in the inbox before launch. Add production anti-spam/rate limiting if needed.

## Acceptance checklist
- Open all six navigation destinations directly and from the header on desktop and phone.
- Verify no blank document on hard refresh; confirm pre-rendered HTML includes catalogue cards.
- Check mobile menu open/close, viewport widths 320/375/390 px, touch targets and no horizontal scroll.
- Search/filter catalogue, select different product variants, verify archived pricing and currency estimates.
- Check every approved image and placeholder, filters, and click-to-call/WhatsApp/email.
- Send a valid test enquiry and confirm inbox receipt; invalid fields and failed email delivery must show errors.
- Replace testimonial, project caption, registration and VAT placeholders only with approved information.

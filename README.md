# VANTA storefront starter

A Next.js storefront starter with a black/purple theme, responsive layout, product search and category filters, and a cart preview.

## Important launch status
This is a **pre-launch placeholder storefront**. Products are examples only. Purchases, payments, digital delivery, customer accounts, and supplier integrations are intentionally not enabled. Do not advertise products as available or collect payment until you have confirmed reseller authorization, product supply, pricing, and applicable legal requirements.

The site is independent and does not claim to be affiliated with Klar.gg.

## Run locally
1. Install Node.js 20 or later.
2. Extract this project.
3. In this folder run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000

## Deploy to Vercel
1. Create a GitHub repository and upload these project files.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the repository.
4. Keep the default Next.js build settings and select **Deploy**.
5. Add a custom domain in Project → Settings → Domains if you own one.

## Before accepting orders
- Obtain written reseller authorization and verify whether you are eligible to operate in your location.
- Replace placeholder products with accurate, authorized listings.
- Set up a business email, refund/shipping/digital-delivery terms, privacy notice, and support process.
- Choose a payment provider and confirm that it supports your business and product category.
- Implement server-side order validation, payment webhooks, secure secret storage, and authorized fulfillment.
- Test the complete order/refund flow before launch.

## Customize
Edit `app/page.tsx` to change the placeholder product names, descriptions, and categories. Edit `app/globals.css` to adjust the design.

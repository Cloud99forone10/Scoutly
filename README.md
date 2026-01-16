# Scoutly

A multi-marketplace search and alert tool for resellers, collectors, and bargain hunters. Scoutly helps users research public listings across supported third-party marketplaces, providing price comparisons, alerts, and AI-powered insights.

## Features

- Search across multiple marketplaces in one place
- Get notified when listings match your preferences
- AI-assisted insights for value estimation and listing analysis
- Location-based filtering for relevant results
- Multiple usage modes: Casual, Reseller, Reworker
- Subscription plans: Free, Starter, Plus, Pro

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- ESLint

## Project Structure

- `app/` - Next.js app directory
- `components/` - Reusable React components
- `public/` - Static assets

## Contributing

Contributions are welcome! Please read the contributing guidelines first.

## AI Integration

This project integrates with OpenAI for AI insights and eBay API for real-time listings.

### Setup eBay API

1. Create an eBay Developer account at [developer.ebay.com](https://developer.ebay.com/).
2. Create an application to get Client ID (App ID) and Client Secret (Cert ID).
3. **Important**: Replace the placeholders in `.env.local` with your actual credentials:
   ```
   EBAY_CLIENT_ID=your_actual_client_id
   EBAY_CLIENT_SECRET=your_actual_client_secret
   ```
   Do not use quotes around the values.

The AI Insights section requires valid eBay credentials to fetch real listings.

### Setup OpenAI API

1. Create an OpenAI account at [platform.openai.com](https://platform.openai.com/)
2. Generate an API key
3. Add to `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
   Or set in Vercel environment variables.

The AI Insights section uses OpenAI for analysis in production.
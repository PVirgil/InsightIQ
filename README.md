# InsightIQ

**InsightIQ** is an AI-powered enterprise platform that enables organizations to ingest massive datasets into a unified data lake, run predictive models, and derive real-time strategic insights. It integrates AI/ML analysis, secure user authentication, and optional payments for data services — all deployable seamlessly on Netlify.

---

## 🌟 Features

- **Enterprise Data Lake** – Upload, organize, and manage datasets at scale
- **AI Predictions** – Generate real-time forecasts with embedded AI endpoints
- **User Insights** – Store user-specific predictive results and summaries
- **Secure Auth** – Google-based authentication via NextAuth.js
- **Payments** – Optional Stripe Checkout integration
- **Netlify Optimized** – Ready for serverless deployment

---

## 📦 Tech Stack

- **Frontend**: React (Next.js), Tailwind CSS, Framer Motion
- **Backend**: Next.js API routes, Prisma, PostgreSQL
- **Auth**: NextAuth.js
- **Payments**: Stripe
- **Deployment**: Netlify

---

## 📁 Project Structure

```
/pages
  ├── index.tsx              # Landing page
  ├── dashboard.jsx          # Dataset input and insight viewer
  └── api/
      ├── datalake.ts        # Create data lake entries
      ├── insight.ts         # Create and store AI-generated insights
      ├── ai/predict.ts      # AI predictions
      ├── auth/[...nextauth].ts  # Google OAuth
      └── payment.ts         # Stripe payment session
/lib
  └── prisma.ts              # Prisma client
/prisma
  └── schema.prisma          # DB models
/utils
  └── stripe.ts              # Stripe config
```

---

## 🧪 Sample Input Format

Paste this into the dashboard:

```json
[
  {"name": "Data A", "value": 42},
  {"name": "Data B", "value": 73}
]
```

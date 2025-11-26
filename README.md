# 🛡️ Fraud Detection Dashboard

AI-powered real-time transaction fraud detection system built with React, TypeScript, and Node.js.

## Features

- 🔍 Real-time fraud detection with ML integration
- 📊 Interactive dashboard with charts and analytics
- 💳 Transaction management with search and filters
- 🚨 Real-time alerts and notifications
- 📁 CSV import/export with batch ML predictions
- 📄 PDF report generation
- 🔐 JWT authentication with role-based access
- 🎨 Dark/Light theme
- 📱 Fully responsive design

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173`

**Demo Login:** Use any email/password and select a role (Admin/Analyst)

## Tech Stack

**Frontend:** React 18, TypeScript, Vite, Redux Toolkit, Tailwind CSS, Recharts, Framer Motion

**Backend:** Node.js, Express, MongoDB, JWT, bcryptjs

## Project Structure

```
├── src/
│   ├── components/      # UI components
│   ├── pages/          # Page components
│   ├── store/          # Redux store
│   ├── services/       # API services
│   ├── utils/          # Utilities
│   └── types/          # TypeScript types
├── backend/
│   ├── controllers/    # API controllers
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   └── middleware/     # Middleware
```

## Backend Setup (Optional)

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Build for Production

```bash
npm run build
```

## License

MIT

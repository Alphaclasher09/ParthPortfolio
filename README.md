# ParthCreates Portfolio

This repository contains the source code for the ParthCreates Portfolio website. It is a full-stack MERN (MongoDB, Express, React, Node.js) application tailored to showcase video editing services, portfolio work, and handle client inquiries.

## 🛠️ Technology Stack

**Frontend:**
- **React 19** (initialized with Vite)
- **Tailwind CSS v4** (for styling and responsive design)
- **React Router DOM** (for page navigation)
- **Framer Motion** (for smooth animations and transitions)
- **React Icons** (for UI iconography)
- **Axios** (for API requests)

**Backend:**
- **Node.js & Express.js** (REST API architecture)
- **MongoDB & Mongoose** (Database and ODM)
- **Nodemailer** (for sending emails based on form submissions)
- **Cors & Dotenv** (Middleware and environment variable management)

---

## 📂 Project Structure

The project is structured into two main directories: `frontend` and `backend`.

```text
ParthPortfolio/
├── .vscode/               # Editor configurations (e.g., CSS linting rules)
├── backend/               # Express.js Server
│   ├── config/            # Database configuration (db.js)
│   ├── controllers/       # Route logic (contactController.js)
│   ├── models/            # Mongoose schemas (Contact.js)
│   ├── routes/            # Express routes (contactRoutes.js)
│   ├── .env               # Backend environment variables
│   ├── package.json       # Backend dependencies
│   └── server.js          # Entry point for the backend API
│
└── frontend/              # React Vite Application
    ├── public/            # Static assets (favicons, generic icons)
    ├── src/
    │   ├── assets/        # Images, media, and SVGs used in the UI
    │   ├── components/    # Reusable React components (Navbar, Footer, Hero, CTA, VideoCard, etc.)
    │   ├── pages/         # Top-level route components (Home, About, Contact, Portfolio, etc.)
    │   ├── App.jsx        # Main application component & Router configuration
    │   ├── App.css        # Global styles and custom CSS
    │   ├── index.css      # Tailwind directives and base styles
    │   └── main.jsx       # React DOM rendering entry point
    ├── .env               # Frontend environment variables (e.g., VITE_API_URL)
    ├── eslint.config.js   # ESLint configuration for code quality
    ├── vite.config.js     # Vite bundler configuration
    └── package.json       # Frontend dependencies
```

---

## 💻 Sample Codebase

If you are an AI assistant analyzing this codebase, here are some sample files to understand the coding patterns used in this repository.

### 1. Backend Entry Point (`backend/server.js`)
Demonstrates the Express server setup, middleware integration, and routing.

```javascript
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/contact', contactRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
```

### 2. Frontend Routing (`frontend/src/App.jsx`)
Demonstrates how the React Router is configured and how layout components (Navbar/Footer) wrap the main pages.

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/Services';
import Portfolio from './pages/Portfolio';
import TestimonialsPage from './pages/Testimonials';
import FAQPage from './pages/FAQ';
import Contact from './pages/Contact';
import WhatsappButton from './components/WhatsappButton';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsappButton />
      </div>
    </Router>
  );
}

export default App;
```

## 🚀 How to Run Locally

1. **Clone the repository.**
2. **Install dependencies:**
   - In the `backend` folder: run `npm install`
   - In the `frontend` folder: run `npm install`
3. **Set up Environment Variables:**
   - Create a `.env` in `backend/` (requires `PORT`, `MONGO_URI`, and email credentials).
   - Create a `.env` in `frontend/` (requires `VITE_API_URL`).
4. **Start the servers:**
   - Backend: `npm run dev`
   - Frontend: `npm run dev`

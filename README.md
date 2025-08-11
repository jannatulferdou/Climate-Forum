# 🌱 EcoVoice - Climate & Sustainability Forum

EcoVoice is a dynamic, full-featured forum web application built with the **MERN Stack**, designed to empower individuals and communities to discuss, share, and collaborate on climate change, sustainability, renewable energy, and green living.

## 🌐 Live Site
🔗 https://climate-forum-5c5e4.web.app

---

## 🚀 Features

### 🌍 Public Pages
- Responsive homepage with announcements and tag-based post search
- View detailed posts with voting, author info, comments, and social sharing
- Membership system integrated with Stripe for premium access

### 👤 User Dashboard
- View & edit personal profile
- Create, manage, and delete your own posts
- Upvote/downvote others’ posts
- Report inappropriate comments

### 🛠️ Admin Dashboard
- View admin profile with pie chart stats (Recharts)
- Manage all users (role update, ban, membership view)
- Post tag management system
- Add and broadcast announcements
- View/delete reported comments

---

## 🔐 Authentication & Authorization

- **Firebase Authentication**
  - Google Sign-in
  - Email/password
- **JWT-Based Role Access**
  - Public Routes
  - Private Routes (authenticated users only)
  - Admin Routes (admins only)

---

## 📦 Tech Stack

### 🖥️ Frontend
Built with **React.js** and enhanced for performance and animations:
- React 19
- React Router DOM 7
- Tailwind CSS 4
- DaisyUI
- Framer Motion
- TanStack React Query
- React Hook Form
- React Icons & Lucide
- Lottie Animations
- Recharts
- React Share
- SweetAlert2
- React Toastify
- React Modal
- Headless UI
- Heroicons
- React Select
- Date-fns / Day.js

### 🗃️ Backend
Robust and secure backend using Express:
- Express 5
- MongoDB
- Firebase Admin SDK
- Stripe Payment Gateway
- JWT for authentication
- Dotenv
- Cors
- Cookie-Parser

---

## 📦 Dependencies

```json
{
  "@headlessui/react": "^2.2.4",
  "@heroicons/react": "^2.2.0",
  "@stripe/stripe-js": "^7.5.0",
  "@tailwindcss/vite": "^4.1.11",
  "@tanstack/react-query": "^5.83.0",
  "axios": "^1.10.0",
  "daisyui": "^5.0.46",
  "date-fns": "^4.1.0",
  "dayjs": "^1.11.13",
  "firebase": "^12.0.0",
  "framer-motion": "^12.23.6",
  "lottie-react": "^2.4.1",
  "lucide-react": "^0.525.0",
  "react": "^19.1.0",
  "react-chartjs-2": "^5.3.0",
  "react-dom": "^19.1.0",
  "react-hook-form": "^7.60.0",
  "react-hot-toast": "^2.5.2",
  "react-icons": "^5.5.0",
  "react-modal": "^3.16.3",
  "react-router": "^7.6.3",
  "react-router-dom": "^7.7.0",
  "react-select": "^5.10.2",
  "react-share": "^5.2.2",
  "react-toastify": "^11.0.5",
  "recharts": "^3.1.0",
  "sweetalert2": "^11.22.2",
  "tailwindcss": "^4.1.11"
}

## ⚙️ Installation

# Clone the repository
git clone https://github.com/jannatulferdou/Climate-Forum.git

# Navigate to the project directory
cd Climate-Forum

# Install dependencies
npm install

# Run the development server
npm run dev

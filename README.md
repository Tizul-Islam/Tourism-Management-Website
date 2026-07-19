# Explore Bangladesh - Tourism Management Website

![Explore Bangladesh Banner](https://images.unsplash.com/photo-1608928352885-3532c253b27b?q=80&w=2070&auto=format&fit=crop)

> **Discover the beauty of Bangladesh.**

A premium, modern, and fully responsive MERN stack web application built specifically to showcase the beauty of Bangladesh. Users can discover breathtaking tourist spots, add their own experiences, and manage their lists seamlessly.

## 🌟 Key Features
- **Firebase Authentication**: Secure Email/Password, Google, and GitHub login functionality with persistent state.
- **Full CRUD Operations**: Users can Create, Read, Update, and Delete tourist spots directly interacting with MongoDB.
- **Premium UI/UX**: Designed using Tailwind CSS and DaisyUI, featuring glassmorphism, responsive grids, and beautiful gradients.
- **Smooth Animations**: Integrated with `swiper` for dynamic hero sliders and `react-awesome-reveal` for scroll animations.
- **Dark/Light Mode**: User preference saved to local storage with a seamless toggle switch.
- **Secure Private Routes**: Specific pages (Add, Update, My List) are protected and accessible only to authenticated users.

## 🛠️ Tech Stack
**Frontend:**
- React 19 (Vite)
- React Router DOM
- Tailwind CSS & DaisyUI
- Firebase Auth
- Axios
- React Hot Toast
- Framer Motion / React Awesome Reveal

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- CORS
- Dotenv

## 🚀 Installation & Setup

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   ```

2. **Backend Setup**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
   Start the backend server:
   ```bash
   node index.js
   ```

3. **Frontend Setup**:
   ```bash
   cd client
   npm install
   ```
   Create a `.env.local` file in the `client` directory with your Firebase config:
   ```env
   VITE_apiKey=your_api_key
   VITE_authDomain=your_auth_domain
   VITE_projectId=your_project_id
   VITE_storageBucket=your_storage_bucket
   VITE_messagingSenderId=your_messaging_sender_id
   VITE_appId=your_app_id
   ```
   Start the frontend app:
   ```bash
   npm run dev
   ```

## 🔗 Live Links
- **Live Website**: *(Insert Vercel/Netlify Link Here)*
- **Client Side Repository**: *(Insert GitHub Link Here)*
- **Server Side Repository**: *(Insert GitHub Link Here)*

---
*Developed with modern best practices, responsive design, and SEO considerations.*

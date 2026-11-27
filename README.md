# 📸 Instagram Web App (Next.js 14 + Supabase + Tailwind CSS)

An interactive, dark-mode Instagram Web application featuring custom glassmorphism styling, full authentication workflows, media feed interactions, real-time simulated messaging, WebRTC-based video call interface, account privacy controls, and theme customization.

---

## ✨ Features

- **Auth System:**
  - 3D CSS perspective card-flip animation between Login and Sign-Up.
  - Integration with Supabase Auth (`signUp`, `signInWithPassword`, session persistence).
  - Synchronized user profile metadata (`username`, `full_name`).

- **Core Social Experience:**
  - **Feed:** Interactive posts with double-tap to like animations, dynamic comment threads, and post saving.
  - **Account Privacy:** Gated content access for private accounts (profile header visible, posts/reels locked until followed).
  - **Post Creation:** Local photo upload preview modal with customizable captions and vibe selector.
  - **Reels:** Vertical video/media viewer with double-tap heart animations and comment drawer overlays.
  - **Explore & Search:** Dynamic account lookup with recent search history caching.

- **Real-Time Direct Messaging & Voice/Video Calling:**
  - Interactive chat list with simulated live response timeouts and typing indicators.
  - Voice and WebRTC Video Calling overlay (`navigator.mediaDevices.getUserMedia`) with audio/video toggle state.

- **Theme & Personalization Engine:**
  - Custom dark color palette featuring Jet Black (`#050505`), Cerulean Blue (`#2a52be`), and Neon Rose (`#f62681`).
  - Customizable theme switcher with persistent local storage saving (`Cosmic Cityscape`, `Neon Cyber`, `Cerulean Sky`, `Midnight Glass`).

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router, React 18, TypeScript)
- **Styling:** Tailwind CSS, Custom CSS Keyframe Animations
- **Backend & Auth:** Supabase Auth & PostgreSQL database client
- **Icons & Graphics:** Custom SVG Parallax Cityscape, Framer-inspired Glassmorphism
- **Media Access:** Web Browser Media Devices API (`getUserMedia`)

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/instagram-clone.git](https://github.com/your-username/instagram-clone.git)
   cd instagram-clone"# InstaClone" 

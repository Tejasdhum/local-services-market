# Smart Local Services Marketplace 🛠️

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge&logo=mongodb)
![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB?style=for-the-badge&logo=react)
![Socket.io](https://img.shields.io/badge/Realtime-Socket.io-black?style=for-the-badge&logo=socket.io)

A comprehensive, real-time marketplace allowing users to discover, book, and track local service professionals (plumbers, electricians, tutors, etc.) instantly. Built as a clone of Urban Company with a premium glassmorphic UI and robust full-stack architecture.

## 🌟 Key Features

- **Categorized Discovery:** Search rapidly through a categorized directory of local experts.
- **Micro-Animations & Premium Design:** Uses a completely custom, responsive, vanilla-CSS architecture relying on vibrant gradients and sleek `lucide-react` icons.
- **One-Click Booking:** Seamless creation of service engagements.
- **Real-Time Live Tracking:** A dedicated dashboard leveraging secure `Socket.io` connections to autonomously push and visualize live status updates (Requested ➔ On the Way ➔ In Progress ➔ Completed) on a responsive timeline.
- **Resilient Backend:** Express + Node.js server gracefully falls back to an in-memory database store if local MongoDB services are offline, guaranteeing zero-configuration testing.

## 🏗️ Architecture

The project operates heavily on the **MERN** stack paradigm, bifurcated into a clear client-server REST layout.

- `/client`: A blazingly fast React Single Page App bundled with Vite. Handling frontend routing via `react-router-dom`.
- `/server`: Node/Express ecosystem containing the core business logic, Mongoose Schemas (`models.js`), and a centralized WebSocket pipeline for tracking.

## 🚀 Getting Started

To run this application locally, you will need two terminal windows to execute the separate micro-services.

### Prerequisites
- Node.js (v16+)
- MongoDB (Optional: The server handles missing DB connections internally for testing)

### 1. Start the Server 
```bash
cd server
npm install
node server.js
```
*Your backend will initialize successfully on port `3001`.*

### 2. Start the Client UI
```bash
cd client
npm install
npm run dev
```
*Vite will compile and serve the project locally (typically `localhost:5173`).*

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📄 License
This MVP is available under the MIT License.

const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const { Booking } = require("./models");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Mock Provider Data
const providers = [
  { id: "p1", name: "Ramesh Sharma", service: "Plumber", rating: 4.8, reviews: 120, location: "Local Area", price: "₹300/hr", avatar: "https://images.unsplash.com/photo-1607547169623-281b37dd1bdc?auto=format&fit=crop&q=60&w=200" },
  { id: "p2", name: "Anita Desk", service: "Electrician", rating: 4.5, reviews: 85, location: "North City", price: "₹450/hr", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=60&w=200" },
  { id: "p3", name: "Vijay Singh", service: "Carpenter", rating: 4.9, reviews: 204, location: "East Zone", price: "₹500/hr", avatar: "https://images.unsplash.com/photo-1542475147-92ce5ffb61f8?auto=format&fit=crop&q=60&w=200" },
  { id: "p4", name: "Sita Kumari", service: "Tutor", rating: 4.7, reviews: 140, location: "Center", price: "₹800/hr", avatar: "https://images.unsplash.com/photo-1580894732444-8ecded7900b4?auto=format&fit=crop&q=60&w=200" }
];

// Fallback logic for DB identical to previous system strategy
let memoryBookings = {}; 
let isDbConnected = false;

mongoose.connect("mongodb://127.0.0.1:27017/urban-company-clone")
  .then(() => {
    console.log("Connected to MongoDB -> urban-company-clone");
    isDbConnected = true;
  })
  .catch(err => {
    console.warn("\n⚠️ MongoDB is not running locally. Using in-memory array for bookings!\n");
  });

// HTTP Rest Routes
app.get("/api/providers", (req, res) => {
  res.json(providers);
});

app.post("/api/bookings", async (req, res) => {
  const { providerId, service } = req.body;
  if (!providerId || !service) return res.status(400).json({ error: "Missing fields" });

  try {
    let newBooking;
    if (isDbConnected) {
      newBooking = await Booking.create({ providerId, service });
    } else {
      newBooking = {
        _id: "book_" + Math.random().toString(36).substr(2, 9),
        providerId,
        service,
        status: "requested",
        createdAt: new Date()
      };
      memoryBookings[newBooking._id] = newBooking;
    }
    res.json(newBooking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// WebSocket Tracker Configuration
io.on("connection", socket => {
  console.log("Client connected:", socket.id);

  // Clients join a specific tracking room upon booking confirmation
  socket.on("join-tracking", (bookingId) => {
    socket.join(bookingId);
    console.log(`Socket ${socket.id} started tracking booking ${bookingId}`);

    // Simulation: Push progress states over time automatically via backend timers
    const states = ["en-route", "in-progress", "completed"];
    
    states.forEach((status, index) => {
      setTimeout(async () => {
        
        // Update DB or memory
        let finalBookingStatus;
        if (isDbConnected) {
          try {
             const b = await Booking.findById(bookingId);
             if (b) {
               b.status = status;
               await b.save();
               finalBookingStatus = status;
             }
          } catch(e) {}
        } else {
           if (memoryBookings[bookingId]) {
             memoryBookings[bookingId].status = status;
             finalBookingStatus = status;
           }
        }
        
        // Broadcast to tracking room
        io.to(bookingId).emit("status-update", { bookingId, status: finalBookingStatus || status });
        
      }, (index + 1) * 7000); // Progress advances every 7 seconds for the demo MVP
    });
  });
});

const PORT = 3001;
server.listen(PORT, () => console.log(`Smart Local Services Server listening on port ${PORT}`));

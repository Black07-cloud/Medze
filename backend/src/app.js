const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const authRoutes = require("./modules/authentication/routes/auth.routes");
const hospitalRoutes = require("./modules/hospitals/routes/hospital.routes");
const doctorRoutes = require("./modules/doctors/routes/doctor.routes");
const appointmentRoutes = require("./modules/appointments/routes/appointment.routes");
const healthRoutes = require("./modules/health/routes/health.routes");
const medicineRoutes = require("./modules/medicines/routes/medicine.routes");
const emergencyRoutes = require("./modules/emergency/routes/emergency.routes");
const educationRoutes = require("./modules/education/routes/education.routes");

const path = require("path");

const app = express();

app.use(cors());
app.use(helmet({
  crossOriginResourcePolicy: false // Allows serving images to other origins
}));
app.use(express.json());

// Serve static images
app.use("/images", express.static(path.join(__dirname, "../public/images")));

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Medze API 🚀"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/education", educationRoutes);
const schemeRoutes = require("./modules/schemes/routes/scheme.routes");
app.use("/api/schemes", schemeRoutes);
const nutritionRoutes = require("./modules/nutrition/routes/nutrition.routes");
app.use("/api/nutrition", nutritionRoutes);

module.exports = app;

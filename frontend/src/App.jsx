import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import HealthVitals from "./pages/health/HealthVitals";
import WaterTracker from "./pages/health/WaterTracker";
import Nutrition from "./pages/nutrition/Nutrition";
import FoodDetails from "./pages/nutrition/FoodDetails";
import DietPlans from "./pages/nutrition/DietPlans";
import DietPlanDetails from "./pages/nutrition/DietPlanDetails";
import HealthTips from "./pages/nutrition/HealthTips";
import HealthTipDetails from "./pages/nutrition/HealthTipDetails";
import HealthEducation from "./pages/education/HealthEducation";
import EducationArticleDetails from "./pages/education/EducationArticleDetails";
import Appointments from "./pages/appointments/Appointments";
import BookAppointment from "./pages/appointments/BookAppointment";
import AppointmentDetails from "./pages/appointments/AppointmentDetails";
import Emergency from "./pages/emergency/Emergency";
import EmergencyContacts from "./pages/emergency/EmergencyContacts";
import SOSHistory from "./pages/emergency/SOSHistory";
import Medicines from "./pages/medicines/Medicines";
import MedicineDetails from "./pages/medicines/MedicineDetails";
import MyMedicines from "./pages/medicines/MyMedicines";
import MedicineReminders from "./pages/medicines/MedicineReminders";
import Schemes from "./pages/schemes/Schemes";
import SchemeDetails from "./pages/schemes/SchemeDetails";
import AIAssistant from "./pages/ai/AIAssistant";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
        </Route>
        <Route path="/health/vitals" element={<HealthVitals />} />
        <Route path="/health/water" element={<WaterTracker />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/nutrition/:id" element={<FoodDetails />} />
        <Route path="/nutrition/diet-plans" element={<DietPlans />} />
        <Route path="/nutrition/diet-plans/:id" element={<DietPlanDetails />} />
        <Route path="/nutrition/tips" element={<HealthTips />} />
        <Route path="/nutrition/tips/:id" element={<HealthTipDetails />} />
        <Route path="/education" element={<HealthEducation />} />
        <Route path="/education/:id" element={<EducationArticleDetails />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/appointments/:id" element={<AppointmentDetails />} />
        <Route path="/appointments/book" element={<BookAppointment />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/emergency/contacts" element={<EmergencyContacts />} />
        <Route path="/emergency/history" element={<SOSHistory />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/medicines/:id" element={<MedicineDetails />} />
        <Route path="/medicines/my" element={<MyMedicines />} />
        <Route path="/medicines/my/reminders" element={<MedicineReminders />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/schemes/:id" element={<SchemeDetails />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;

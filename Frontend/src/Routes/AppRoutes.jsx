
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Product from "../pages/Product";
import Staff from "../pages/Staff";
import Analytics from "../pages/Analytics";
import Setting from "../Pages/Setting";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/product" element={<Product />} />
    <Route path="/staff" element={<Staff />} />
    <Route path="/analytics" element={<Analytics />} />
    <Route path="/setting" element={<Setting />} />
  </Routes>
);

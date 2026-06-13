import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import About from "../pages/About";
import CarDetails from "../pages/CarDetails";
import Contact from "../pages/Contact";
import Finance from "../pages/Finance";
import Home from "../pages/Home";
import Inventory from "../pages/Inventory";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="inventory/:id" element={<CarDetails />} />
        <Route path="finance" element={<Finance />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

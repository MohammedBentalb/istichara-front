// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Lawyers from "./pages/lawyers";
import OneLawyer from "./pages/oneLawyer";
import RegisterPro from "./pages/registerPro";
import Layout from "./layout/layout";
import Login from "./pages/login";
import Register from "./components/register";
import DashLawyers from "./pages/dashboard/dashLawyers";
import DashboardHuissiers from "./pages/dashboard/DashboardHuissiers";
import UpdatePro from "./pages/updatePro";
import Huissiers from "./pages/huissiers";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/avocats" element={<Lawyers />} />
          <Route path="/huissiers" element={<Huissiers />} />
          <Route path="/avocats/:id" element={<OneLawyer />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/professional/create" element={<RegisterPro />} />
          <Route path="/professional/update/:id" element={<RegisterPro />} />
          <Route
            path="/professional/avocats/:id"
            element={<UpdatePro professionalType="avocat" />}
          />
          <Route
            path="/professional/huissiers/:id"
            element={<UpdatePro professionalType="huissier" />}
          />
        </Route>
        <Route path="/dashboard" element={<DashLawyers />} />
        <Route path="/dashboard/huissiers" element={<DashboardHuissiers />} />
      </Routes>
    </BrowserRouter>
  );
}

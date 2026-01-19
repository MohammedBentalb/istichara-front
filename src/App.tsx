// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Lawyers from "./pages/lawyers";
import OneLawyer from "./pages/oneLawyer";
import RegisterPro from "./pages/registerPro";
import Layout from "./layout/layout";
import Login from "./pages/login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/avocats" element={<Lawyers />} />
        <Route path="/avocats/:id" element={<OneLawyer />} />
        <Route path="/professional/register" element={<RegisterPro />} />
        <Route path="/auth/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

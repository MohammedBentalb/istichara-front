// src/layouts/Layout.jsx
import { Outlet } from "react-router-dom";
import LayoutHeader from "../components/layoutHeader";

export default function Layout() {
  return (
    <>
      <LayoutHeader />

      <main>
        <Outlet />
      </main>
    </>
  );
}

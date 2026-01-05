import { Route, Routes } from "react-router-dom";

import { AuthLayout } from "@src/layouts/AuthLayout";
import { MainLayout } from "@src/layouts/MainLayout";

import About from "@src/pages/About";
import Home from "@src/pages/Home";
import Login from "@src/pages/Login";
import Playground from "@src/pages/Playground";

import { RequireAuth } from "@src/routers/RequireAuth";

export function AppRoutes() {
  return (
    <Routes>
      {/* Auth pages */}
      <Route element={<AuthLayout />}>
        <Route path="/auth/login" element={<Login />} />
      </Route>

      {/* Protected app pages (cần login) */}
      <Route element={<RequireAuth />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/playground" element={<Playground />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<div className="p-6 text-sm opacity-70">404</div>} />
    </Routes>
  );
}

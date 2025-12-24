import { useTranslation } from "react-i18next";
import { Link, Route, Routes } from "react-router-dom";

import { LanguageSwitcher } from "@src/components/LanguageSwitcher";
import About from "@src/pages/About";
import Home from "@src/pages/Home";

export function AppRoutes() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-3xl p-6">
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t("appTitle")}</h1>
          <nav className="mt-2 flex gap-3 text-sm underline">
            <Link to="/">{t("home")}</Link>
            <Link to="/about">{t("about")}</Link>
          </nav>
        </div>

        <LanguageSwitcher />
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<div className="text-sm opacity-70">404</div>} />
      </Routes>
    </div>
  );
}

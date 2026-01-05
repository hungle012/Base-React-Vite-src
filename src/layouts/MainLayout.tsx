import { useTranslation } from "react-i18next";
import { Link, Outlet } from "react-router-dom";

import { LanguageSwitcher } from "@src/components/LanguageSwitcher";
import { useAppStore } from "@src/stores/useAppStores";

export function MainLayout() {
  const { t } = useTranslation();
  const user = useAppStore((s) => s.user);
  const logout = useAppStore((s) => s.logout);

  return (
    <div className="mx-auto max-w-3xl p-6">
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t("appTitle")}</h1>

          <nav className="mt-2 flex gap-3 text-sm underline">
            <Link to="/">{t("home")}</Link>
            <Link to="/about">{t("about")}</Link>
            <Link to="/playground">Playground</Link>
          </nav>
        </div>

        <LanguageSwitcher />
        <button
          className="rounded-xl border px-3 py-2 text-sm"
          onClick={logout}
          type="button"
          title={user?.name ?? ""}
        >
          Logout
        </button>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

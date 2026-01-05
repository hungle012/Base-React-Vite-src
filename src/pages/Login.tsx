import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

import { useAppStore } from "@src/stores/useAppStores";

type LocationState = { from?: string };

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const login = useAppStore((s) => s.login);

  const from = (location.state as LocationState | null)?.from ?? "/";

  const handleLogin = () => {
    login("Demo User");
    navigate(from, { replace: true });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">{t("auth.loginTitle")}</h2>
      <p className="text-sm opacity-80">{t("auth.loginDesc")}</p>

      <button
        className="w-full rounded-xl border px-3 py-2 text-sm"
        onClick={handleLogin}
        type="button"
      >
        {t("auth.loginBtn")}
      </button>
    </div>
  );
}

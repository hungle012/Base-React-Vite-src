import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { http } from "@src/services/index";

type Todo = { id: number; title: string; completed: boolean };

export default function Home() {
  const { t } = useTranslation();

  const { data, isLoading, error } = useQuery({
    queryKey: ["todo", 1],
    queryFn: async () => (await http.get<Todo>("/todos/1")).data
  });

  return (
    <section className="space-y-3">
      <p className="text-sm">{t("hello", { name: "User" })}</p>

      {isLoading && <div className="text-sm opacity-70">Loading…</div>}
      {error && <div className="text-sm text-red-600">Error</div>}

      {data && (
        <div className="rounded-2xl border p-4">
          <div className="text-sm font-semibold">Todo #{data.id}</div>
          <div className="text-sm opacity-80">{data.title}</div>
          <div className="mt-2 text-xs opacity-60">Completed: {String(data.completed)}</div>
        </div>
      )}
    </section>
  );
}

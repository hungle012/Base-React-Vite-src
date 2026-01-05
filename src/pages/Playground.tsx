import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

import { createTodo, fetchTodos, type Todo } from "@src/services/todos";
import { useAppStore } from "@src/stores/useAppStores";

const makeSchema = (t: (k: string) => string) =>
  z.object({
    name: z.string().min(2, t("err.nameMin")),
    email: z.string().email(t("err.emailInvalid"))
  });

type FormValues = {
  name: string;
  email: string;
};

export default function Playground() {
  const { t } = useTranslation();

  // Zustand demo
  const count = useAppStore((s) => s.count);
  const inc = useAppStore((s) => s.inc);
  const dec = useAppStore((s) => s.dec);

  const user = useAppStore((s) => s.user);
  const login = useAppStore((s) => s.login);
  const logout = useAppStore((s) => s.logout);

  // RHF + Zod demo
  const schema = useMemo(() => makeSchema(t), [t]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "" }
  });

  const onSubmit = async (values: FormValues) => {
    // demo: login bằng name
    login(values.name);
  };

  // Query demo
  const [limit, setLimit] = useState(10);
  const qc = useQueryClient();

  const todosQuery = useQuery({
    queryKey: ["todos", limit],
    queryFn: () => fetchTodos(limit)
  });

  const createMutation = useMutation({
    mutationFn: (title: string) => createTodo(title),
    onSuccess: async () => {
      // invalidate để refetch
      await qc.invalidateQueries({ queryKey: ["todos"] });
    }
  });

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">{t("playground.title")}</h2>

      {/* i18n: chỉ cần dùng t() là thấy đang hoạt động */}
      <section className="rounded-2xl border p-4 space-y-2">
        <div className="text-sm font-semibold">{t("playground.i18n")}</div>
        <p className="text-sm opacity-80">{t("playground.i18nDesc")}</p>
      </section>

      {/* Zustand */}
      <section className="rounded-2xl border p-4 space-y-3">
        <div className="text-sm font-semibold">{t("playground.zustand")}</div>

        <div className="flex items-center gap-3">
          <button className="rounded-xl border px-3 py-2 text-sm" onClick={dec} type="button">
            -1
          </button>
          <div className="text-sm">
            {t("playground.count")}: <b>{count}</b>
          </div>
          <button className="rounded-xl border px-3 py-2 text-sm" onClick={inc} type="button">
            +1
          </button>
        </div>

        <div className="text-sm">
          {t("playground.user")}:{" "}
          {user ? <b>{user.name}</b> : <span className="opacity-70">{t("playground.none")}</span>}
        </div>

        <button
          className="rounded-xl border px-3 py-2 text-sm"
          onClick={logout}
          type="button"
          disabled={!user}
        >
          {t("playground.logout")}
        </button>
      </section>

      {/* RHF + Zod */}
      <section className="rounded-2xl border p-4 space-y-3">
        <div className="text-sm font-semibold">{t("playground.form")}</div>

        <form className="grid gap-3" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm"
              placeholder={t("form.name")}
              {...register("name")}
            />
            {errors.name && <div className="mt-1 text-xs text-red-600">{errors.name.message}</div>}
          </div>

          <div>
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm"
              placeholder={t("form.email")}
              {...register("email")}
            />
            {errors.email && (
              <div className="mt-1 text-xs text-red-600">{errors.email.message}</div>
            )}
          </div>

          <button
            className="rounded-xl border px-3 py-2 text-sm"
            type="submit"
            disabled={isSubmitting}
          >
            {t("form.submit")}
          </button>
        </form>

        <p className="text-xs opacity-70">{t("playground.formHint")}</p>
      </section>

      {/* Query + Axios */}
      <section className="rounded-2xl border p-4 space-y-3">
        <div className="text-sm font-semibold">{t("playground.query")}</div>

        <div className="flex items-center gap-3">
          <label className="text-sm opacity-80">{t("playground.limit")}</label>
          <select
            className="rounded-xl border px-3 py-2 text-sm"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
          >
            {[5, 10, 20].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>

          <button
            className="rounded-xl border px-3 py-2 text-sm"
            type="button"
            onClick={() => createMutation.mutate(t("playground.newTodoTitle"))}
            disabled={createMutation.isPending}
          >
            {t("playground.addTodo")}
          </button>
        </div>

        {todosQuery.isLoading && <div className="text-sm opacity-70">Loading…</div>}
        {todosQuery.error && <div className="text-sm text-red-600">Error</div>}

        {todosQuery.data && <TodoList todos={todosQuery.data} />}
      </section>
    </div>
  );
}

function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <ul className="grid gap-2">
      {todos.map((t) => (
        <li key={t.id} className="rounded-xl border p-3 text-sm">
          <div className="font-semibold">#{t.id}</div>
          <div className="opacity-80">{t.title}</div>
        </li>
      ))}
    </ul>
  );
}

import { http } from "@src/services/index";

export type Todo = { id: number; title: string; completed: boolean };

export async function fetchTodos(limit = 10): Promise<Todo[]> {
  const res = await http.get<Todo[]>("/todos", { params: { _limit: limit } });
  return res.data;
}

// JSONPlaceholder không thật sự tạo, nhưng ta giả lập response
export async function createTodo(title: string): Promise<Todo> {
  const res = await http.post<Todo>("/todos", { title, completed: false });
  return { ...res.data, id: Date.now() };
}

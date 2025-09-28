import { AxiosInstance } from "./instance";
import { CreateTodoInput, UpdateTodoInput } from "../schemas/todo";
import {
  CreateCollectionInput,
  UpdateCollectionInput,
} from "../schemas/collection";
import {
  useQuery,
  useQueryClient,
  QueryClient,
  useMutation,
} from "@tanstack/react-query";
import { Todo, TodoWithCollection } from "@/types/todo";

// todos

// GET
// /api/v1/todos/
// Get All Todos
export const getTodos = () => {
  return useQuery({
    queryKey: ["todos"],
    queryFn: async (): Promise<TodoWithCollection[]> => {
      const { data } = await AxiosInstance.get("/api/v1/todos/");
      return data;
    },
  });
};

// GET
// /api/v1/todos/collection/{collection_id}
// Get Todos By Collection
export const useGetTodosbyCollection = (collection_id: string) => {
  return useQuery({
    queryKey: ["todos", collection_id],
    queryFn: async (): Promise<TodoWithCollection[]> => {
      const { data } = await AxiosInstance.get(
        `/api/v1/todos/", ${collection_id}`
      );
      return data;
    },
    enabled: !!collection_id,
  });
};

// POST
// /api/v1/todos/
// Create Todo
export const useCreateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newTodo: CreateCollectionInput) => {
      const response = await AxiosInstance.post("/api/v1/todos/", newTodo);
      return response.data;
    },
    onSuccess: ({ collection_id }) => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      queryClient.invalidateQueries({ queryKey: ["todos", collection_id] });
    },
  });
};

// GET
// /api/v1/todos/{todo_id}
// Get Todo
export const useGetTodo = (todo_id: string) => {
  return useQuery({
    queryKey: ["todo", todo_id],
    queryFn: async (): Promise<Todo> => {
      const response = await AxiosInstance.get(`/api/v1/todos/${todo_id}`);
      return response.data;
    },
    enabled: !!todo_id,
  });
};

// PUT
// /api/v1/todos/{todo_id}
// Update Todo
export const useUpdateTodo = (todo_id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      updatedTodo,
      todo_id,
    }: {
      updatedTodo: UpdateTodoInput;
      todo_id: string;
    }) => {
      const response = await AxiosInstance.put(
        `/api/v1/todos/${todo_id}`,
        updatedTodo
      );
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      queryClient.invalidateQueries({ queryKey: ["todo", todo_id] });
      if (variables.updatedTodo.collection_id) {
        queryClient.invalidateQueries({
          queryKey: ["todos", variables.updatedTodo.collection_id],
        });
      }
    },
  });
};

// DELETE
// /api/v1/todos/{todo_id}
// Delete Todo
export const useDeleteTodo = (todo_id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (todo_id: string) => {
      const response = await AxiosInstance.delete(`/api/v1/todos/${todo_id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
};

import { Collection } from "./collection";

export interface Todo {
  title: string;
  description: string;
  status: "pending" | "archived" | "completed";
  collection_id: string;
  id: string;
  created_at: string;
  updated_at: string;
}

export type TodoWithCollection = Todo & {
  collection: Collection
}

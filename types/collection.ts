import { Todo } from "./todo";

export interface Collection {
  id: string;
  title: string;
  description: string;
}

export type CollectionWithTodos = Collection & {
  todos: Todo[];
};

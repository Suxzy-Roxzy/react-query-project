import { Todo } from "./todo";

export interface Collection {
  id: string ;
  name: string;
  description: string;
}

export type CollectionWithTodos = Collection & {
  todos: Todo[];
};

export type collection_id = Pick<Collection, "id">;
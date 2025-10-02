"use client";
import TodoCard from "../components/todocard";
import TodoForm from "../components/todoform";
import React, { useState } from "react";
import { Todo } from "../types/todo";
import { useGetTodos } from "../data/todo";
import TodoCollection from "@/components/todocollection";
import { useGetCollections } from "@/data/collections";
import { Collection } from "@/types/collection";

const TodoContainer = () => {
  const [isediting, setIsediting] = useState(false);
  const [currenttodo, setCurrenttodo] = useState<Todo | null>(null);
  const { data: todolist } = useGetTodos();
  const [currentCollection, setCurrentCollection] = useState<Collection | null>(
    null
  );
  const [collections, setCollections] = useState<Collection[]>([]);
  // const { data: collections } = useGetCollections();

  console.log(todolist);
  return (
    <div className="flex flex-col items-center bg-gray-100 min-h-screen py-10 mx-auto px-8">
      <h1 className="text-4xl font-bold mb-6 text-blue-500">
        Welcome to My Todo App
      </h1>
      <div className="w-full max-w-[800px] flex flex-col md:flex-row gap-5">
        <TodoCollection
        // currentCollection={currentCollection}
        // setCollections={setCollections}
        />

        {/* input form */}
        <TodoForm
          // collections={collections}
          isediting={isediting}
          currenttodo={currenttodo}
          setIsediting={setIsediting}
          setCurrenttodo={setCurrenttodo}
        />
      </div>

      {/* display */}
      {todolist?.map((todo) => (
        <TodoCard
          todo={todo}
          key={todo.id}
          isediting={isediting}
          setIsediting={setIsediting}
          setCurrenttodo={setCurrenttodo}
        />
      ))}
    </div>
  );
};

export default TodoContainer;

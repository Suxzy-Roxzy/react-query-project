// import React, { useState } from "react";
// import { Todo } from "../types/todo";
// import {
//   CreateTodoInput,
//   TodoSchema,
// } from "../schemas/todo";
// import { toast } from "sonner";
// import { Controller, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useEffect } from "react";
// import { useCreateTodo, useUpdateTodo } from "../data/todo";
// import { useGetCollections } from "../data/collections";

// type TodoProps = {
//   isediting: boolean;
//   setIsediting: React.Dispatch<React.SetStateAction<boolean>>;
//   currenttodo: Todo | null;
//   setCurrenttodo: React.Dispatch<React.SetStateAction<Todo | null>>;
// };

// const TodoForm = ({
//   isediting,
//   setIsediting,
//   currenttodo,
//   setCurrenttodo,
// }: TodoProps) => {
//   const [submitting, setSubmitting] = useState(false);
//   const { mutateAsync: createTodo } = useCreateTodo();
//   const { mutateAsync: updateTodo } = useUpdateTodo();
//   const { data: collections } = useGetCollections();

//   const {
//     handleSubmit,
//     register,
//     reset,
//     formState: { errors, isValid },
//     control,
//   } = useForm<CreateTodoInput>({
//     resolver: zodResolver(createTodoSchema),
//     defaultValues: {
//       title: "",
//       description: "",
//       status: "pending",
//       collection_id: "",
//     },
//   });

//   useEffect(() => {
//     if (currenttodo && isediting) {
//       reset({
//         title: currenttodo.title || "",
//         description: currenttodo.description || "",
//         status: currenttodo.status || "pending",
//         collection_id: currenttodo.collection_id || "",
//       });
//     } else {
//       reset();
//     }
//   }, [currenttodo, reset, isediting]);

//   const handleCancel = () => {
//     setIsediting(false);
//     setCurrenttodo(null);
//     reset();
//   };

//   const submitHandler = async (data: CreateTodoInput) => {
//     setSubmitting(true);
//     toast.loading(`${isediting ? "editing todo .." : "creating todo.."}`, {
//       id: "mutate_todo",
//     });
//     try {
//       if (isediting && currenttodo) {
//         await updateTodo({ todo_id: currenttodo.id, updatedTodo: data });
//       } else {
//         await createTodo(data);
//       }
//       toast.success(
//         `${
//           isediting ? "todo updated successfully" : "todo added successfully"
//         }`,
//         {
//           id: "mutate_todo",
//         }
//       );
//     } catch (error) {
//       toast.error(
//         `error occured while ${isediting ? "updating" : "adding"} Todo`,
//         {
//           id: "mutate_todo",
//         }
//       );
//       console.log(error);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(submitHandler)}
//       className="w-full max-w-md bg-white p-6 rounded-lg shadow-md"
//     >
//       {/* title */}
//       <div className="mb-4">
//         <label className="block text-gray-700 mb-2" htmlFor="title">
//           Task Title
//         </label>
//         <input
//           type="text"
//           id="title"
//           {...register("title")}
//           className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
//         />
//         {errors.title ? (
//           <div className="text-red-600">{errors.title.message}</div>
//         ) : null}
//       </div>

//       {/* description */}
//       <div className="mb-4">
//         <label className="block text-gray-700 mb-2" htmlFor="description">
//           Task Description
//         </label>
//         <Controller
//           control={control}
//           name="description"
//           render={({ field }) => (
//             <textarea
//               id="description"
//               // {...register("description")}
//               required
//               rows={3}
//               {...field}
//               className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
//             ></textarea>
//           )}
//         />
//         {errors.description ? (
//           <div className="text-red-600">{errors.description.message}</div>
//         ) : null}
//       </div>

//       {/* collection_id */}
//       <div className="mb-4">
//         <label className="block text-gray-700 mb-2" htmlFor="description">
//           Collection
//         </label>
//         <Controller
//           control={control}
//           name="collection_id"
//           render={({ field }) => (
//             <select
//               {...field}
//               className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
//             >
//               <option value={""} disabled>
//                 select a collection
//               </option>
//               {collections &&
//                 collections.map((collection) => (
//                   <option value={collection.id}>{collection.name}</option>
//                 ))}
//             </select>
//           )}
//         />
//         {errors.collection_id ? (
//           <div className="text-red-600">{errors.collection_id.message}</div>
//         ) : null}
//       </div>
//       <button
//         type="submit"
//         disabled={isediting && !isValid}
//         className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300 cursor-pointer mb-[10px]"
//       >
//         {isediting ? "Update Todo" : "Add To List"}
//       </button>

//       {currenttodo && isediting && (
//         <button
//           className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-100 transition-colors duration-300 cursor-pointer "
//           onClick={handleCancel}
//           // type="button"
//         >
//           Cancel
//         </button>
//       )}
//     </form>
//   );
// };

// export default TodoForm;

import React from "react";
import { Todo } from "../types/todo";
import { TodoSchema, CreateTodoInput } from "../schemas/todo";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useCreateTodo, useUpdateTodo } from "@/data/todo";
import { useGetCollections } from "@/data/collections";
import { Collection } from "@/types/collection";

type TodoProps = {
  isediting: boolean;
  setIsediting: React.Dispatch<React.SetStateAction<boolean>>;
  currenttodo: Todo | null;
  setCurrenttodo: React.Dispatch<React.SetStateAction<Todo | null>>;
  // collections : Collection[];
};

const Todoform = ({
  isediting,
  setIsediting,
  currenttodo,
  setCurrenttodo,
}: TodoProps) => {
  const [submitting, setSubmitting] = useState(false);
  const { mutateAsync: createTodo } = useCreateTodo();
  const { mutateAsync: updateTodo } = useUpdateTodo();
  const { data: collections } = useGetCollections();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isValid },
    control,
  } = useForm<CreateTodoInput>({
    resolver: zodResolver(TodoSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "pending",
      collection_id: "",
    },
  });

  useEffect(() => {
    if (currenttodo && isediting) {
      reset({
        title: currenttodo.title || "",
        description: currenttodo.description || "",
        status: currenttodo.status || "pending",
        collection_id: currenttodo.collection_id || "",
      });
    } else {
      reset();
    }
  }, [currenttodo, reset, isediting]);

  const handleCancel = () => {
    setIsediting(false);
    setCurrenttodo(null);
    reset();
  };

  const submitHandler = async (data: CreateTodoInput) => {
    setSubmitting(true);
    toast.loading(`${isediting ? "editing todo .." : "creating todo.."}`, {
      id: "mutate_todo",
    });
    try {
      if (isediting && currenttodo) {
        await updateTodo({ todo_id: currenttodo.id, updatedTodo: data });
      } else {
        await createTodo(data);
      }
      toast.success(
        `${
          isediting ? "todo updated successfully" : "todo added successfully"
        }`,
        {
          id: "mutate_todo",
        }
      );
    } catch (error) {
      toast.error(
        `error occured while ${isediting ? "updating" : "adding"} Todo`,
        {
          id: "mutate_todo",
        }
      );
      console.log(error);
    }
    setSubmitting(false);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="w-full bg-white p-6 rounded-lg shadow-md mt-1"
    >
      <h1 className="text-blue-600 font-bold mb-4 text-2xl"> Add your Todo</h1>
      {/* title */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="title">
          Task Title
        </label>
        <input
          type="text"
          id="title"
          {...register("title")}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        {errors.title ? (
          <div className="text-red-600">{errors.title.message}</div>
        ) : null}
      </div>

      {/* description */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="description">
          Task Description
        </label>
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <textarea
              id="description"
              // {...register("description")}
              required
              rows={3}
              {...field}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            ></textarea>
          )}
        />
        {errors.description ? (
          <div className="text-red-600">{errors.description.message}</div>
        ) : null}
      </div>

      {/* collection_id */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="description">
          Collection
        </label>
        <Controller
          control={control}
          name="collection_id"
          render={({ field }) => (
            <select
              {...field}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            >
              <option value={""} disabled>
                select a collection
              </option>
              {collections &&
                collections.map((collection) => (
                  <option key={collection.id} value={collection.id}>
                    {collection.name}
                  </option>
                ))}
            </select>
          )}
        />
        {errors.collection_id ? (
          <div className="text-red-600">{errors.collection_id.message}</div>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={isediting && !isValid}
        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300 cursor-pointer mb-[10px]"
      >
        {isediting ? "Update Todo" : "Add To List"}
      </button>

      {currenttodo && isediting && (
        <button
          className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-100 transition-colors duration-300 cursor-pointer "
          onClick={handleCancel}
          // type="button"
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default Todoform;

import { Dispatch, SetStateAction, useState } from "react";
import { Todo } from "../types/todo";
import { useDeleteTodo, useUpdateTodo } from "../data/todo";
import { toast } from "sonner";

export default function TodoCard({
  todo,
  isediting,
  setIsediting,
  setCurrenttodo,
}: {
  todo: Todo;
  isediting: boolean;
  setIsediting: Dispatch<SetStateAction<boolean>>;
  setCurrenttodo: Dispatch<SetStateAction<Todo | null>>;
}) {
  const { mutateAsync: updateTodo } = useUpdateTodo();
  const { mutateAsync: deleteTodo } = useDeleteTodo();
  const [marking, setMarking] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // handle mark as Completed
  const handleMarkasCompleted = async (todo: Todo) => {
    setMarking(true);
    toast.loading("marking as completed ...", { id: "mark_todo" });
    const updatedTodo = {
      ...todo,
      status:
        todo.status === "pending"
          ? ("completed" as const)
          : ("pending" as const),
    };
    try {
      await updateTodo({
        todo_id: todo.id,
        updatedTodo,
      });
      toast.success(
        ` mark as ${todo.status === "pending" ? "completed" : "pending"}`,
        { id: "mark_todo" }
      );
      setMarking(false);
    } catch (error) {
      console.log(error);
      toast.error("an error occured while updating todo", { id: "mark_todo" });
    }
  };

  // handle Todo deletion
  const handleDelete = async (todo: Todo) => {
    const confirmDeletion = confirm("are you sure you want to delete ?");
    if (confirmDeletion) {
      setDeleting(true);
      toast.loading("deleting Todo ...", { id: "delete_todo" });
      try {
        await deleteTodo(todo.id);
        toast.success("todo deleted successfully", { id: "delete_todo" });
      } catch (error) {
        console.log(error);
        toast.error("an error occured while deleting todo", {
          id: "delete_todo",
        });
      }
    }
  };

  return (
    <div className="my-3 w-full max-w-[900px] bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start justify-between ">
        <div>
          <h2
            className={`text-2xl font-bold ${
              todo.status === "completed" ? "text-gray-600" : "text-blue-500"
            } `}
          >
            {todo.title}
          </h2>
          <p
            className={`text-lg ${
              todo.status === "completed" ? "text-gray-600" : "text-black"
            } font-black`}
          >
            {todo.description}
          </p>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            className="mr-2"
            onChange={() => handleMarkasCompleted(todo)}
            disabled={marking || deleting || isediting}
          />
          <label className="text-gray-700">Mark as completed</label>
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <button
          className={`${
            todo.status === "completed"
              ? "text-gray-500 bg-gray-700"
              : "text-white bg-blue-500"
          } px-4 py-2 rounded mt-2`}
          onClick={() => {
            setIsediting(true);
            setCurrenttodo(todo);
          }}
          disabled={marking || deleting || isediting}
        >
          Edit
        </button>
        <button
          className="bg-red-500 px-4 py-2 rounded mt-2 ml-2"
          disabled={marking || deleting || isediting}
          onClick={() => {
            handleDelete(todo);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CollectionSchema, CreateCollectionInput } from "@/schemas/collection";
import { toast } from "sonner";
import {
  useCreateCollection,
  useGetCollection,
  useUpdateCollection,
} from "@/data/collections";
// import {collection_id} from "@/types/collection";
import { Collection } from "@/types/collection";

const TodoCollection = ({
  // currentCollection,
}: {
  // currentCollection: Collection | null;
}) => {
  const [submitting, setSubmitting] = useState(false);
  const { mutateAsync: createCollection } = useCreateCollection();
  const { mutateAsync: updateCollection } = useUpdateCollection();
  // const { data } = useGetCollection(collection_id)

  const {
    formState: { errors, isValid },
    register,
    handleSubmit,
    control,
    reset,
  } = useForm<CreateCollectionInput>({
    resolver: zodResolver(CollectionSchema),
    defaultValues:{
      name: "",
      description: "",
    }
  });

  // const submitHandlerForCollection = async (data: CreateCollectionInput) => {
  //   setSubmitting(true);
  //     toast.loading("creating collection.."), {
  //     id: "mutate_todo",
  //   });
  //   try {
  //     if (currentCollection) {
  //       await updateCollection({ current_id: collection_id.id, updatedTodo: data });
  //     } else {
  //       await createCollection(data);
  //     }
  //     toast.success(
  //       `${
  //         isediting ? "todo updated successfully" : "todo added successfully"
  //       }`,
  //       {
  //         id: "mutate_todo",
  //       }
  //     );
  //   } catch (error) {
  //     toast.error(
  //       `error occured while ${isediting ? "updating" : "adding"} Todo`,
  //       {
  //         id: "mutate_todo",
  //       }
  //     );
  //     console.log(error);
  //   }
  // };

  const collectionSubmitHandler = async (data: CreateCollectionInput) => {
    setSubmitting(true);
    toast.loading("creating collection..", {
      id: "mutate_collection",
    });
    try {
      // if (currentCollection) {
      //   await updateCollection({ collection_id: currentCollection.id, updatedCollection: data });
      // } else {
      await createCollection(data);
      console.log(data)
      toast.success("collection added successfully", {
        id: "mutate_collection",
      });

      // })
    } catch (error) {
      toast.error("error occured while adding collection", {
        id: "mutate_collection",
      });
      console.log(error);
    }
    setSubmitting(false);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(collectionSubmitHandler)}
      className="w-full  bg-white p-6 rounded-lg shadow-md mt-2.5"
    >
      <h2 className="text-blue-600 font-bold mb-4 text-2xl">Add New Collection</h2>

      {/* title */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="title">
          Task Title
        </label>
        <input
          type="text"
          id="title"
          {...register("name")}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        {errors.name ? (
          <div className="text-red-600">{errors.name.message}</div>
        ) : null}
      </div>

      {/* description */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="description">
          Description
        </label>
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <textarea
              id="description"
              {...field}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              rows={4}
            ></textarea>
          )}
        />
        {errors.description ? (
          <div className="text-red-600">{errors.description.message}</div>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={!isValid && submitting}
        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300 cursor-pointer mb-[10px]"
      >
        Add To Collection
      </button>
    </form>
  );
};

export default TodoCollection;

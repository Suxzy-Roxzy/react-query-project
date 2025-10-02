import { AxiosInstance } from "./instance";
import {
  CollectionSchema,
  CreateCollectionInput,
  UpdateCollectionInput,
} from "../schemas/collection";
import { Collection, CollectionWithTodos } from "../types/collection";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// GET
// /api/v1/todos/collections/
// Get All Collections
export const useGetCollections = () => {
  return useQuery({
    queryKey: ["collections"],
    queryFn: async (): Promise<CollectionWithTodos[]> => {
      const response = await AxiosInstance.get("/api/v1/todos/collections/");
      return response.data;
    },
  });
};

// POST
// /api/v1/todos/collections/
// Create Collection
export const useCreateCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newCollection: CreateCollectionInput) => {
      const response = await AxiosInstance.post(
        "/api/v1/todos/collections/",
        newCollection
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
};

// GET
// /api/v1/todos/collections/{collection_id}
// Get Collection
export const useGetCollection = (collection_id: string) => {
  return useQuery({
    queryKey: ["collection", collection_id],
    queryFn: async (): Promise<CollectionWithTodos> => {
      const response = await AxiosInstance.get(
        `/api/v1/todos/collections/${collection_id}`
      );
      return response.data;
    },
    enabled: !!collection_id,
  });
};

// PUT
// /api/v1/todos/collections/{collection_id}
// Update Collection
export const useUpdateCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      updatedCollection,
      collection_id,
    }: {
      updatedCollection: UpdateCollectionInput;
      collection_id: string;
    }) => {
      const response = await AxiosInstance.put(
        `/api/v1/todos/collections/${collection_id}`,
        updatedCollection
      );
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
      queryClient.invalidateQueries({
        queryKey: ["collection", variables.collection_id],
      });
    },
  });
};

// DELETE
// /api/v1/todos/collections/{collection_id}
// Delete Collection
export const useDeleteCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (collection_id: string) => {
      const response = await AxiosInstance.delete(
        `/api/v1/todos/collections/${collection_id}`
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
};

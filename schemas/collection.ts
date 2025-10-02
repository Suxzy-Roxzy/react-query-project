import {z} from 'zod';

export const CollectionSchema = z.object({
  name: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

export type CreateCollectionInput = z.infer<typeof CollectionSchema>;
export type UpdateCollectionInput = Partial<CreateCollectionInput>;


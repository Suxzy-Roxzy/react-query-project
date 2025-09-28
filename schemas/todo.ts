import z from 'zod';


export const TodoSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['pending', 'in-progress', 'completed']).default('pending'),
  collection_id: z.string().uuid('Invalid collection ID format'),
});

export type CreateTodoInput = z.infer<typeof TodoSchema>;
export type UpdateTodoInput = Partial<CreateTodoInput>;
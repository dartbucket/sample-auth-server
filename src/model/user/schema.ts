import { z } from "zod";

export const createUserInput = z.object({
  name: z.string().min(5).max(40),
  email: z.email(),
  password: z.string(),
});

export const loginInput = z.object({
  email: z.email(),
  password: z.string(),
});

export type CreateUserInput = z.infer<typeof createUserInput>;
export type LoginInput = z.infer<typeof loginInput>;

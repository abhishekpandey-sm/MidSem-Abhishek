import { password } from "bun";
import { z } from "zod";

export const registerSchema = z.object({
    email: z.email(),
    name: z.string().optional(),
    password: z.string().min(6),
});

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6)
})

export const blogSchema = z.object({
    title: z.string().min(1),
    content: z.string().min(1),
    image: z.string().optional()
})

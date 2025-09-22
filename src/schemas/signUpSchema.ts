import * as z from 'zod';

export const usernameValidation = z
    .string()
    .min(2, "User name must be atleast 2 characters")
    .max(20, "Usename must be no more than 20 characters")
    .regex(/^[a-zA-Z-0-9_]+$/, 'Username must not contain special character')


export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.email({message: "Invalid email address"}),
    password: z.string().min(6, {message:"password must atleast 6 characters"})
})
const { z } = require("zod");

const signUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters")
    .regex(/^[A-Za-z\s]+$/, "Name can only contain alphabets and spaces"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(100, "Email cannot exceed 100 characters")
    .email("Invalid email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password cannot exceed 100 characters")
    .regex(/^\S+$/, "Password cannot contain spaces"),
});

const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(100, "Email cannot exceed 100 characters")
    .email("Invalid email address"),

  password: z
    .string()
    .min(1, "Password is required"),
});

const signUp = (request) => {
  return signUpSchema.parse(request);
};

const signIn = (request) => {
  return signInSchema.parse(request);
};

module.exports = {
  signUp,
  signIn,
};